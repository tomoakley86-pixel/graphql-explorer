// lib/config.ts
// API configuration – set GRAPHQL_API_URL to use your GraphQL API instead of mock data.

export function getGraphQLApiUrl(): string | undefined {
  return process.env.GRAPHQL_API_URL || process.env.NEXT_PUBLIC_GRAPHQL_API_URL;
}

export function useLiveApi(): boolean {
  const url = getGraphQLApiUrl();
  return typeof url === 'string' && url.length > 0;
}
