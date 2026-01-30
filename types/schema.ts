// types/schema.ts
// Core type definitions for GraphQL schema elements

export interface Field {
  name: string;
  type: string;
  nullable: boolean;
  description: string;
}

export interface Operation {
  name: string;
  description: string;
  fields: Field[];
  examples?: Example[];
  type: 'query' | 'mutation';
}

export interface ObjectType {
  name: string;
  description: string;
  fields: Field[];
  relatedTypes: string[];
}

export interface Example {
  title: string;
  description: string;
  code: string;
}

export interface SchemaStats {
  queries: number;
  mutations: number;
  types: number;
  examples: number;
}

export interface SchemaData {
  queries: Operation[];
  mutations: Operation[];
  types: ObjectType[];
  stats: SchemaStats;
}
