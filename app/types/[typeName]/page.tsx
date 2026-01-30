import Link from 'next/link';
import { Box, ChevronRight } from 'lucide-react';
import { getTypeByName, getSchemaData } from '@/lib/schemaUtils';

interface TypeDetailPageProps {
  params: {
    typeName: string;
  };
}

const SCALARS = ['String', 'Int', 'Float', 'Boolean', 'ID', 'DateTime', 'Date'];

export default async function TypeDetailPage({ params }: TypeDetailPageProps) {
  const type = await getTypeByName(params.typeName);
  const schema = await getSchemaData();
  const typeNames = new Set(schema.types.map((t) => t.name));

  if (!type) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Type not found</h2>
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
          <span>Object Types</span>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="text-gray-900 font-mono">{type.name}</span>
        </div>

        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 rounded-lg border bg-purple-50 text-purple-700 border-purple-200 shrink-0">
              <Box className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl font-mono font-semibold text-gray-900">{type.name}</h1>
                <span className="text-sm px-3 py-1 rounded border bg-purple-50 text-purple-700 border-purple-200">
                  Object
                </span>
              </div>
              <p className="text-gray-700 text-lg">
                {type.description || 'No description available.'}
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
                {type.fields.map((field) => {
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

        {/* Related Types */}
        {(() => {
          const validRelated = (type.relatedTypes ?? []).filter((n) =>
            typeNames.has(n)
          );
          if (validRelated.length === 0) return null;

          return (
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Related Types
              </h2>
              <div className="flex flex-wrap gap-2">
                {validRelated.map((relatedTypeName) => (
                  <Link
                    key={relatedTypeName}
                    href={`/types/${relatedTypeName}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-mono text-gray-900 transition-colors"
                  >
                    {relatedTypeName}
                    <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
