// lib/schemaUtils.ts
// Utility functions for working with schema data

import { existsSync, readFileSync, statSync } from 'fs';
import { join } from 'path';
import { mockSchemaData } from './mockData';
import { introspectionToSchemaData } from './introspectionToSchema';
import { Operation, ObjectType, SchemaData } from '@/types/schema';

let cached: SchemaData | null = null;
let cachedMetadata: { lastUpdated: string; version: string } | null = null;

function loadSchemaData(): SchemaData {
  if (cached) return cached;
  const schemaPath = join(process.cwd(), 'schema.json');
  if (existsSync(schemaPath)) {
    try {
      const raw = JSON.parse(readFileSync(schemaPath, 'utf-8'));
      cached = introspectionToSchemaData(raw);
      try {
        const stat = statSync(schemaPath);
        cachedMetadata = {
          lastUpdated: stat.mtime.toISOString(),
          version: '1.0',
        };
      } catch {
        cachedMetadata = { lastUpdated: new Date().toISOString(), version: '1.0' };
      }
      return cached;
    } catch {
      // fallback to mock
    }
  }
  cached = mockSchemaData;
  cachedMetadata = { lastUpdated: new Date().toISOString(), version: '1.0' };
  return cached;
}

export function getSchemaMetadata(): { lastUpdated: string; version: string } {
  loadSchemaData();
  return cachedMetadata ?? { lastUpdated: new Date().toISOString(), version: '1.0' };
}

export async function getSchemaData() {
  return loadSchemaData();
}

export async function getOperationByName(name: string, type: 'query' | 'mutation'): Promise<Operation | null> {
  const schema = loadSchemaData();
  const operations = type === 'query' ? schema.queries : schema.mutations;
  return operations.find((op) => op.name === name) || null;
}

export async function getTypeByName(name: string): Promise<ObjectType | null> {
  const schema = loadSchemaData();
  return schema.types.find((t) => t.name === name) || null;
}

export async function searchSchema(query: string) {
  const schema = loadSchemaData();
  const lowerQuery = query.toLowerCase();

  const matchingQueries = schema.queries.filter(
    (q) =>
      q.name.toLowerCase().includes(lowerQuery) || q.description.toLowerCase().includes(lowerQuery)
  );
  const matchingMutations = schema.mutations.filter(
    (m) =>
      m.name.toLowerCase().includes(lowerQuery) || m.description.toLowerCase().includes(lowerQuery)
  );
  const matchingTypes = schema.types.filter(
    (t) =>
      t.name.toLowerCase().includes(lowerQuery) || t.description.toLowerCase().includes(lowerQuery)
  );

  return {
    queries: matchingQueries,
    mutations: matchingMutations,
    types: matchingTypes,
    totalResults: matchingQueries.length + matchingMutations.length + matchingTypes.length,
  };
}
