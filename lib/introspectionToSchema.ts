/**
 * Transform introspected schema.json (from scripts/introspect-schema.js)
 * into SchemaData for the graphql-explorer app.
 */

import { SchemaData, Operation, ObjectType, Field } from '@/types/schema';
import type { Example } from '@/types/schema';

interface IntrospectedField {
  name: string;
  description: string | null;
  type: string;
  typeDisplay: string;
  nullable: boolean;
}

interface IntrospectedType {
  name: string;
  kind: string;
  description: string | null;
  fields: IntrospectedField[];
  inputFields: IntrospectedField[];
  enumValues: { name: string; description: string | null }[];
}

interface IntrospectedSchema {
  types: IntrospectedType[];
  stats?: { objectTypes: number; inputTypes: number; enums: number; scalars: number };
}

const SCALAR_NAMES = new Set(['String', 'ID', 'Int', 'Float', 'Boolean', 'Date', 'JSON']);

function mapField(f: IntrospectedField): Field {
  return {
    name: f.name,
    type: f.typeDisplay,
    nullable: f.nullable,
    description: f.description ?? '',
  };
}

function byName(types: IntrospectedType[]) {
  const m = new Map<string, IntrospectedType>();
  for (const t of types) m.set(t.name, t);
  return m;
}

function baseType(typeDisplay: string): string {
  return typeDisplay.replace(/[\[\]!]/g, '').trim();
}

function isObjectType(base: string, objectTypeNames: Set<string>): boolean {
  return objectTypeNames.has(base);
}

/**
 * Build a minimal GraphQL selection set string for example queries.
 * Scalars: just the field name. Objects: fieldName { id } or { __typename }.
 */
function buildSelectionSet(
  fields: Field[],
  byTypeName: Map<string, IntrospectedType>,
  objectTypeNames: Set<string>,
  indent: string
): string {
  const lines: string[] = [];
  const max = Math.min(fields.length, 12);
  for (let i = 0; i < max; i++) {
    const f = fields[i];
    const base = baseType(f.type);
    if (SCALAR_NAMES.has(base) || !isObjectType(base, objectTypeNames)) {
      lines.push(`${indent}${f.name}`);
    } else {
      const t = byTypeName.get(base);
      const sub = t?.fields?.find((sf) => sf.name === 'id') ? 'id' : '__typename';
      lines.push(`${indent}${f.name} { ${sub} }`);
    }
  }
  return lines.join('\n');
}

function pascalize(name: string): string {
  return name.replace(/(?:^|_)([a-z])/gi, (_, c) => (c ?? '').toUpperCase());
}

function generateExample(
  op: IntrospectedField,
  opType: 'query' | 'mutation',
  fields: Field[],
  byTypeName: Map<string, IntrospectedType>,
  objectTypeNames: Set<string>
): Example {
  const opName = op.name;
  const opLabel = pascalize(opName);
  const keyword = opType === 'query' ? 'query' : 'mutation';
  const isScalarReturn = fields.length === 0;
  const body = isScalarReturn
    ? `  ${opName}`
    : `  ${opName} {\n${buildSelectionSet(fields, byTypeName, objectTypeNames, '    ')}\n  }`;
  const code = `${keyword} ${opLabel} {\n${body}\n}`;
  const title = `Example: ${opLabel}`;
  const description =
    op.description?.trim() ||
    (opType === 'query' ? `Fetch ${opName} with common fields.` : `Run ${opName} mutation.`);
  return { title, description, code };
}

export function introspectionToSchemaData(raw: IntrospectedSchema): SchemaData {
  const types = raw.types;
  const byTypeName = byName(types);
  const objectTypeNames = new Set(
    types.filter((t) => t.kind === 'OBJECT' && t.name !== 'Query' && t.name !== 'Mutation').map((t) => t.name)
  );

  const queryType = types.find((t) => t.name === 'Query');
  const mutationType = types.find((t) => t.name === 'Mutation');

  function opFields(rootField: IntrospectedField): Field[] {
    const t = byTypeName.get(rootField.type);
    if (!t?.fields?.length) return [];
    return t.fields.map(mapField);
  }

  const queries: Operation[] = (queryType?.fields ?? []).map((op) => {
    const fields = opFields(op);
    const examples: Example[] = [generateExample(op, 'query', fields, byTypeName, objectTypeNames)];
    return {
      name: op.name,
      type: 'query' as const,
      description: op.description ?? '',
      fields,
      examples,
    };
  });

  const mutations: Operation[] = (mutationType?.fields ?? []).map((op) => {
    const fields = opFields(op);
    const examples: Example[] = [generateExample(op, 'mutation', fields, byTypeName, objectTypeNames)];
    return {
      name: op.name,
      type: 'mutation' as const,
      description: op.description ?? '',
      fields,
      examples,
    };
  });

  const objectTypes: ObjectType[] = types
    .filter((t) => t.kind === 'OBJECT' && t.name !== 'Query' && t.name !== 'Mutation')
    .map((t) => {
      const fields = (t.fields ?? []).map(mapField);
      const relatedTypes = [...new Set(fields.map((f) => f.type.replace(/[\[\]!]/g, '')).filter((n) => objectTypeNames.has(n)))];
      return {
        name: t.name,
        description: t.description ?? '',
        fields,
        relatedTypes,
      };
    });

  const examplesCount =
    queries.reduce((acc, q) => acc + (q.examples?.length ?? 0), 0) +
    mutations.reduce((acc, m) => acc + (m.examples?.length ?? 0), 0);

  return {
    queries,
    mutations,
    types: objectTypes,
    stats: {
      queries: queries.length,
      mutations: mutations.length,
      types: objectTypes.length,
      examples: examplesCount,
    },
  };
}
