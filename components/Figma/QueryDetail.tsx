import Link from 'next/link';
import { FileText, ChevronRight } from 'lucide-react';
import GraphQLExampleQuery from '@/components/docs/GraphQLExampleQuery';

export interface QueryDetailField {
  name: string;
  type: string;
  nullable: boolean;
  description: string;
}

export interface QueryDetailExample {
  title: string;
  description: string;
  code: string;
}

export interface QueryDetailQuery {
  name: string;
  description: string;
  fields: QueryDetailField[];
  examples?: QueryDetailExample[];
}

interface QueryDetailProps {
  query: QueryDetailQuery | null;
  typeNames?: Set<string>;
}

const SCALARS = ['String', 'Int', 'Float', 'Boolean', 'ID', 'DateTime', 'Date'];

export default function QueryDetail({
  query,
  typeNames = new Set(),
}: QueryDetailProps) {
  if (!query) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Query not found
          </h2>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <Link href="/queries" className="hover:text-gray-900">
            Queries
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="text-gray-900 font-mono">{query.name}</span>
        </div>

        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg border bg-blue-50 text-blue-700 border-blue-200 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl font-mono font-semibold text-gray-900">
                  {query.name}
                </h1>
                <span className="text-sm px-3 py-1 rounded border bg-blue-50 text-blue-700 border-blue-200">
                  Query
                </span>
              </div>
              <p className="text-gray-700 text-lg">
                {query.description || 'No description available.'}
              </p>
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
                {query.fields.map((field) => {
                  const baseType = field.type.replace(/[!\[\]]/g, '');
                  const isLinkable =
                    !SCALARS.includes(baseType) && typeNames.has(baseType);

                  return (
                    <tr key={field.name} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <code className="text-sm font-mono text-gray-900">
                          {field.name}
                        </code>
                      </td>
                      <td className="py-3 px-4">
                        {isLinkable ? (
                          <Link
                            href={`/types/${baseType}`}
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
                        {field.description || '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Example Queries */}
        {query.examples && query.examples.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Example Queries
            </h2>
            <div className="space-y-6">
              {query.examples.map((example, idx) => (
                <GraphQLExampleQuery
                  key={`${example.title}-${idx}`}
                  title={example.title}
                  description={example.description}
                  code={example.code}
                  showCopyButton
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
