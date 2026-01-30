'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, FileText, Edit, Box } from 'lucide-react';

interface HomePageContentProps {
  queriesCount: number;
  mutationsCount: number;
  objectTypesCount: number;
  lastUpdated: string;
  version: string;
}

export default function HomePageContent({
  queriesCount,
  mutationsCount,
  objectTypesCount,
  lastUpdated,
  version,
}: HomePageContentProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const cats = [
    {
      name: 'Queries',
      description: 'Read operations to fetch data from the API',
      count: queriesCount,
      icon: FileText,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      categoryParam: 'queries',
    },
    {
      name: 'Mutations',
      description: 'Write operations to create, update, or delete data',
      count: mutationsCount,
      icon: Edit,
      color: 'bg-green-50 text-green-600 border-green-200',
      categoryParam: 'mutations',
    },
    {
      name: 'Object Types',
      description: 'Data structures and schemas used throughout the API',
      count: objectTypesCount,
      icon: Box,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      categoryParam: 'object types',
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleCategoryClick = (categoryParam: string) => {
    router.push(`/search?category=${encodeURIComponent(categoryParam)}`);
  };

  const formattedDate = new Date(lastUpdated).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Explore Our GraphQL API
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Comprehensive documentation to help you understand and integrate with our data
            platform. Search for types, fields, and queries or browse by category.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for types, fields, queries..."
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              />
            </div>
          </form>
        </div>

        {/* Schema Categories */}
        <div className="space-y-4 mb-8">
          {cats.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                type="button"
                onClick={() => handleCategoryClick(category.categoryParam)}
                className="w-full text-left bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md hover:border-gray-300 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg border ${category.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {category.name}
                      </h3>
                      <span className="text-sm text-gray-500 font-mono">
                        {category.count} items
                      </span>
                    </div>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Schema Info */}
        <div className="text-center text-sm text-gray-500 pt-8 border-t">
          <p>Schema last updated: {formattedDate}</p>
          <p className="mt-1">Version {version}</p>
        </div>
      </div>
    </div>
  );
}
