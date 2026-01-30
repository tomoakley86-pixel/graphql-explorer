#!/usr/bin/env node
/**
 * GraphQL Schema Introspection Script
 *
 * Fetches your API's schema via GraphQL introspection and outputs
 * structured JSON: types, fields, descriptions, nullability.
 *
 * Default: SpaceX public API (no auth)
 *   https://api.spacex.land/graphql
 *   Schema explorer: https://studio.apollographql.com/public/SpaceX-pxxbxen/variant/current/home
 *
 * Usage:
 *   node scripts/introspect-schema.js              # default SpaceX
 *   node scripts/introspect-schema.js -o schema.json
 *   GRAPHQL_API_URL=<url> node scripts/introspect-schema.js
 *   node scripts/introspect-schema.js <url> [-o schema.json]
 */

const DEFAULT_GRAPHQL_URL = 'https://api.spacex.land/graphql';
const FALLBACK_GRAPHQL_URL = 'https://spacex-production.up.railway.app/';
const ALTRATA_GRAPHQL_URL = 'https://profile.altrata.com/v1/graphiql/';
const ALTRATA_TOKEN_URL = 'https://api.auth.altrata.com/oauth2/token';

/** Load .env from project root if present (simple KEY=value, no extra deps). */
function loadEnv() {
  try {
    const fs = require('fs');
    const path = require('path');
    const p = path.join(process.cwd(), '.env');
    if (!fs.existsSync(p)) return;
    const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (!m) continue;
      const key = m[1];
      let val = m[2].trim();
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1).replace(/\\"/g, '"');
      else if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1).replace(/\\'/g, "'");
      if (!process.env[key]) process.env[key] = val;
    }
  } catch (_) {}
}
loadEnv();

const INTROSPECTION_QUERY = `
  query IntrospectSchema {
    __schema {
      types {
        name
        kind
        description
        fields {
          name
          description
          type {
            kind
            name
            ofType {
              kind
              name
              ofType {
                kind
                name
                ofType { kind, name }
              }
            }
          }
        }
        inputFields {
          name
          description
          type {
            kind
            name
            ofType {
              kind
              name
              ofType { kind, name }
            }
          }
        }
        enumValues {
          name
          description
        }
      }
    }
  }
`;

/**
 * Unwrap GraphQL type (NON_NULL, LIST, etc.) to get:
 * - baseType: underlying type name (e.g. "String", "User")
 * - nullable: whether this field can be null
 * - typeDisplay: human-readable type (e.g. "String", "[String]", "User!")
 */
function unwrapType(type) {
  if (!type) return { baseType: 'Unknown', nullable: true, typeDisplay: 'Unknown' };
  const kind = type.kind;
  const name = type.name || '';

  if (kind === 'NON_NULL') {
    const inner = unwrapType(type.ofType);
    return {
      baseType: inner.baseType,
      nullable: false,
      typeDisplay: inner.typeDisplay + '!',
    };
  }
  if (kind === 'LIST') {
    const inner = unwrapType(type.ofType);
    return {
      baseType: inner.baseType,
      nullable: true,
      typeDisplay: `[${inner.typeDisplay}]`,
    };
  }
  return {
    baseType: name,
    nullable: true,
    typeDisplay: name,
  };
}

function convertField(f) {
  const { baseType, nullable, typeDisplay } = unwrapType(f.type);
  return {
    name: f.name,
    description: f.description || null,
    type: baseType,
    typeDisplay,
    nullable,
  };
}

function convertType(t) {
  const skip = ['__Schema', '__Type', '__Field', '__InputValue', '__EnumValue', '__Directive'];
  if (t.name.startsWith('__') || skip.includes(t.name)) return null;

  const result = {
    name: t.name,
    kind: t.kind,
    description: t.description || null,
    fields: [],
    inputFields: [],
    enumValues: [],
  };

  if (t.fields) {
    result.fields = t.fields.map(convertField);
  }
  if (t.inputFields && t.inputFields.length) {
    result.inputFields = t.inputFields.map((f) => ({
      ...convertField(f),
      inputField: true,
    }));
  }
  if (t.enumValues && t.enumValues.length) {
    result.enumValues = t.enumValues.map((ev) => ({
      name: ev.name,
      description: ev.description || null,
    }));
  }

  return result;
}

/**
 * Exchange Altrata username/password for an OAuth2 access token.
 * Uses Basic auth + X-API-Key per Altrata docs.
 */
async function getAltrataAccessToken(username, password, apiKey) {
  const basic = Buffer.from(`${username}:${password}`, 'utf8').toString('base64');
  const url = `${ALTRATA_TOKEN_URL}?grant_type=client_credentials`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-API-Key': apiKey,
      'Authorization': `Basic ${basic}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token request failed (${res.status}): ${text || res.statusText}`);
  }

  const data = await res.json();
  if (!data.access_token) {
    throw new Error('Token response missing access_token');
  }
  return data.access_token;
}

/**
 * Build auth headers for GraphQL requests.
 * - Altrata username/password: fetch token, then Bearer + X-API-Key.
 * - Altrata token only: Bearer + X-API-Key.
 * - Generic Bearer: Authorization only.
 */
async function buildAuthHeaders() {
  const apiKey = process.env.ALTRATA_API_KEY;
  const username = process.env.ALTRATA_USERNAME;
  const password = process.env.ALTRATA_PASSWORD;
  const existingToken = process.env.ALTRATA_AUTH_TOKEN || process.env.GRAPHQL_AUTH_TOKEN;

  if (username && password && apiKey) {
    const token = await getAltrataAccessToken(username, password, apiKey);
    return { 'X-API-Key': apiKey, 'Authorization': `Bearer ${token}` };
  }
  if (existingToken && apiKey) {
    return { 'X-API-Key': apiKey, 'Authorization': `Bearer ${existingToken}` };
  }
  if (existingToken) {
    return { 'Authorization': `Bearer ${existingToken}` };
  }
  return {};
}

async function fetchSchema(apiUrl, authHeaders = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...authHeaders,
  };

  let res;
  try {
    res = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: INTROSPECTION_QUERY }),
    });
  } catch (err) {
    const cause = err.cause ? ` (${err.cause.message})` : '';
    throw new Error(
      `fetch failed${cause}. Possible causes: DNS, firewall, proxy, or TLS. Try another network or GRAPHQL_API_URL.`
    );
  }

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}. Check your API URL and credentials.`);
  }

  const json = await res.json();
  if (json.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors, null, 2)}`);
  }
  if (!json.data?.__schema) {
    throw new Error('Introspection failed: no __schema in response.');
  }

  return json.data.__schema;
}

function buildStructuredSchema(__schema) {
  const types = __schema.types
    .map(convertType)
    .filter(Boolean);

  return {
    types,
    stats: {
      objectTypes: types.filter((t) => t.kind === 'OBJECT').length,
      inputTypes: types.filter((t) => t.kind === 'INPUT_OBJECT').length,
      enums: types.filter((t) => t.kind === 'ENUM').length,
      scalars: types.filter((t) => t.kind === 'SCALAR').length,
    },
  };
}

function parseArgs() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('-o');
  const outFile = outIdx !== -1 ? args[outIdx + 1] : null;
  if (outIdx !== -1) args.splice(outIdx, 2);
  return { urlArg: args[0] || null, outFile };
}

async function main() {
  const { urlArg, outFile } = parseArgs();
  const useAltrata = !!(
    process.env.ALTRATA_USERNAME &&
    process.env.ALTRATA_PASSWORD &&
    process.env.ALTRATA_API_KEY
  );
  const useAltrataToken = !useAltrata && process.env.ALTRATA_API_KEY && (process.env.ALTRATA_AUTH_TOKEN || process.env.GRAPHQL_AUTH_TOKEN);

  const apiUrl =
    process.env.GRAPHQL_API_URL ||
    urlArg ||
    (useAltrata || useAltrataToken ? ALTRATA_GRAPHQL_URL : DEFAULT_GRAPHQL_URL);
  const useDefaultSpaceX = !process.env.GRAPHQL_API_URL && !urlArg && !useAltrata && !useAltrataToken;

  if (useAltrata) console.error('Obtaining Altrata access token...');
  console.error(`Fetching schema from ${apiUrl}...`);

  const authHeaders = await buildAuthHeaders();
  let __schema;
  try {
    __schema = await fetchSchema(apiUrl, authHeaders);
  } catch (e) {
    if (useDefaultSpaceX && apiUrl === DEFAULT_GRAPHQL_URL && FALLBACK_GRAPHQL_URL) {
      console.error(`Primary failed. Trying fallback ${FALLBACK_GRAPHQL_URL}...`);
      __schema = await fetchSchema(FALLBACK_GRAPHQL_URL, authHeaders);
    } else {
      throw e;
    }
  }
  const structured = buildStructuredSchema(__schema);
  const json = JSON.stringify(structured, null, 2);

  if (outFile) {
    const fs = await import('fs');
    fs.writeFileSync(outFile, json, 'utf8');
    console.error(`Wrote ${outFile}`);
  } else {
    console.log(json);
  }
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
