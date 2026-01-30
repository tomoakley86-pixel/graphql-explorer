'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search } from 'lucide-react';
import OperationList from '@/components/schema/OperationList';
import TypeList from '@/components/schema/TypeList';
import {
  searchSchemaClient,
  filterByCategory,
} from '@/lib/searchSchemaClient';
import type { SchemaData } from '@/types/schema';

export default function SearchPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get('q')?.trim() ?? '';
  const category = searchParams.get('category')?.trim().toLowerCase();

  const [schema, setSchema] = useState<SchemaData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState(q);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch('/api/schema')
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          const msg = (data && typeof data.details === 'string')
            ? data.details
            : (data && typeof data.error === 'string')
              ? data.error
              : `Failed to load schema (${res.status})`;
          throw new Error(msg);
        }
        return data as SchemaData;
      })
      .then((data) => {
        if (!cancelled) setSchema(data);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load schema');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [retry]);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const term = searchInput.trim();
      if (term) router.push(`/search?q=${encodeURIComponent(term)}`);
    },
    [router, searchInput]
  );

  const isCategory =
    category === 'queries' || category === 'mutations' || category === 'object types';
  const hasQuery = q.length > 0;

  const results = schema
    ? isCategory
      ? filterByCategory(schema, category as 'queries' | 'mutations' | 'object types')
      : hasQuery
        ? searchSchemaClient(schema, q)
        : { queries: [], mutations: [], types: [] }
    : { queries: [], mutations: [], types: [] };

  const totalResults =
    results.queries.length + results.mutations.length + results.types.length;
  const categoryLabel =
    category === 'queries'
      ? 'Queries'
      : category === 'mutations'
        ? 'Mutations'
        : category === 'object types'
          ? 'Object Types'
          : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <p className="text-gray-600">Loading schema…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Failed to load schema
          </h2>
          <p className="text-red-600 mb-4 font-mono text-sm">{error}</p>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => {
                setError(null);
                setLoading(true);
                setRetry((r) => r + 1);
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
            >
              Retry
            </button>
            <Link
              href="/"
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-sm font-medium text-gray-700"
            >
              Return to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!hasQuery && !isCategory) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-6 py-16">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">Search</h1>
          <form onSubmit={handleSearch} className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search type names, field names, descriptions…"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </form>
          <p className="text-gray-600">
            Enter a search term to find queries, mutations, or types. Or go back to{' '}
            <Link href="/" className="text-blue-600 hover:underline">
              home
            </Link>{' '}
            and choose a category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search type names, field names, descriptions…"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </form>

        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          {categoryLabel ?? 'Search Results'}
        </h1>
        <p className="text-gray-600 mb-8">
          {categoryLabel
            ? `Showing ${totalResults} ${categoryLabel.toLowerCase()}`
            : `Found ${totalResults} results for "${q}"`}
        </p>

        {results.queries.length > 0 && (
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Queries ({results.queries.length})
            </h2>
            <OperationList operations={results.queries} type="query" />
          </section>
        )}

        {results.mutations.length > 0 && (
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Mutations ({results.mutations.length})
            </h2>
            <OperationList operations={results.mutations} type="mutation" />
          </section>
        )}

        {results.types.length > 0 && (
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Object Types ({results.types.length})
            </h2>
            <TypeList types={results.types} />
          </section>
        )}

        {totalResults === 0 && (
          <p className="text-gray-600">No results found. Try different search terms.</p>
        )}
      </div>
    </div>
  );
}
