/**
 * Client-side search: filter schema by type names, field names, and descriptions.
 */

import type { SchemaData, Operation, ObjectType, Field } from '@/types/schema';

function matches(term: string, ...values: (string | undefined)[]): boolean {
  const t = term.toLowerCase();
  return values.some((v) => v != null && v.toLowerCase().includes(t));
}

function operationMatches(op: Operation, term: string): boolean {
  if (matches(term, op.name, op.description)) return true;
  return op.fields.some(
    (f: Field) => matches(term, f.name, f.description)
  );
}

function typeMatches(type: ObjectType, term: string): boolean {
  if (matches(term, type.name, type.description)) return true;
  return type.fields.some(
    (f: Field) => matches(term, f.name, f.description)
  );
}

export function searchSchemaClient(
  schema: SchemaData,
  query: string
): { queries: Operation[]; mutations: Operation[]; types: ObjectType[] } {
  const q = query.trim();
  if (!q) {
    return {
      queries: schema.queries,
      mutations: schema.mutations,
      types: schema.types,
    };
  }

  return {
    queries: schema.queries.filter((op) => operationMatches(op, q)),
    mutations: schema.mutations.filter((op) => operationMatches(op, q)),
    types: schema.types.filter((t) => typeMatches(t, q)),
  };
}

export function filterByCategory(
  schema: SchemaData,
  category: 'queries' | 'mutations' | 'object types'
): { queries: Operation[]; mutations: Operation[]; types: ObjectType[] } {
  switch (category) {
    case 'queries':
      return {
        queries: schema.queries,
        mutations: [],
        types: [],
      };
    case 'mutations':
      return {
        queries: [],
        mutations: schema.mutations,
        types: [],
      };
    case 'object types':
      return {
        queries: [],
        mutations: [],
        types: schema.types,
      };
    default:
      return { queries: [], mutations: [], types: [] };
  }
}
