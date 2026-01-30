import { Suspense } from 'react';
import SearchPageClient from '@/components/search/SearchPageClient';

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchPageClient />
    </Suspense>
  );
}

function SearchFallback() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-gray-600">Loading…</p>
      </div>
    </div>
  );
}
