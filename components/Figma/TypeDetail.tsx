'use client';

import Link from 'next/link';
import {
  FileText,
  Edit,
  Box,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface TypeDetailField {
  name: string;
  type: string;
  nullable: boolean;
  description: string;
}

export interface TypeDetailType {
  id?: string;
  name: string;
  category: 'Query' | 'Mutation' | 'Object';
  description: string;
  fields: TypeDetailField[];
  relatedTypes: string[];
}

export interface TypeDetailExample {
  typeId: string;
  title: string;
  explanation: string;
  query: string;
}

interface TypeDetailProps {
  type: TypeDetailType | null;
  types?: { id?: string; name: string }[];
  exampleQueries?: TypeDetailExample[];
}

function getCategoryIcon(cat: string): LucideIcon {
  if (cat === 'Query') return FileText;
  if (cat === 'Mutation') return Edit;
  return Box;
}

function getCategoryColor(cat: string): string {
  if (cat === 'Query') return 'bg-blue-50 text-blue-700 border-blue-200';
  if (cat === 'Mutation') return 'bg-green-50 text-green-700 border-green-200';
  return 'bg-purple-50 text-purple-700 border-purple-200';
}

export default function TypeDetail({
  type,
  types = [],
  exampleQueries = [],
}: TypeDetailProps) {
  if (!type) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Type not found
          </h2>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  const examples = exampleQueries.filter((eq) => eq.typeId === (type.id ?? type.name));
  const Icon = getCategoryIcon(type.category);
  const categoryLabel =
    type.category === 'Query'
      ? 'Queries'
      : type.category === 'Mutation'
        ? 'Mutations'
        : 'Object Types';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="capitalize">{categoryLabel}</span>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="text-gray-900 font-mono">{type.name}</span>
        </div>

        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div
              className={`p-3 rounded-lg border shrink-0 ${getCategoryColor(type.category)}`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl font-mono font-semibold text-gray-900">
                  {type.name}
                </h1>
                <span
                  className={`text-sm px-3 py-1 rounded border ${getCategoryColor(type.category)}`}
                >
                  {type.category}
                </span>
              </div>
              <p className="text-gray-700 text-lg">{type.description}</p>
            </div>
          </div>
        </div>

        {/* Fields Table */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Fields</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Field Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Nullability
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {type.fields.map((field, index) => {
                  const baseType = field.type.replace(/[!\[\]]/g, '');
                  const relatedType = types.find((t) => t.name === baseType);
                  const typeSlug = relatedType?.id ?? relatedType?.name ?? baseType;

                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <code className="text-sm font-mono text-gray-900">
                          {field.name}
                        </code>
                      </td>
                      <td className="py-3 px-4">
                        {relatedType ? (
                          <Link
                            href={`/types/${typeSlug}`}
                            className="text-sm font-mono text-blue-600 hover:text-blue-700 hover:underline"
                          >
                            {field.type}
                          </Link>
                        ) : (
                          <code className="text-sm font-mono text-gray-700">
                            {field.type}
                          </code>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            field.nullable
                              ? 'bg-yellow-50 text-yellow-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {field.nullable ? 'Nullable' : 'Non-null'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {field.description}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Related Types */}
        {type.relatedTypes.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Related Types
            </h2>
            <div className="flex flex-wrap gap-2">
              {type.relatedTypes.map((relatedTypeName) => {
                const related = types.find((t) => t.name === relatedTypeName);
                if (!related) return null;
                const slug = related.id ?? related.name;
                return (
                  <Link
                    key={slug}
                    href={`/types/${slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-mono text-gray-900 transition-colors"
                  >
                    {related.name}
                    <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Example Queries */}
        {examples.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Example Queries
            </h2>
            <div className="space-y-6">
              {examples.map((example, idx) => (
                <div
                  key={`${example.title}-${idx}`}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <div className="bg-gray-50 px-5 py-3 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {example.title}
                    </h3>
                    <p className="text-sm text-gray-600">{example.explanation}</p>
                  </div>
                  <pre className="m-0 p-5 bg-gray-900 text-gray-100 text-sm font-mono overflow-x-auto">
                    <code>{example.query}</code>
                  </pre>
                  <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      Open in Playground
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
