import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import OperationList from '@/components/schema/OperationList';
import { getSchemaData } from '@/lib/schemaUtils';

export default async function MutationsPage() {
  const schema = await getSchemaData();
  const mutations = schema.mutations;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="text-gray-900 font-medium">Mutations</span>
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Mutations
        </h1>
        <p className="text-gray-600 mb-8">
          {mutations.length} {mutations.length === 1 ? 'mutation' : 'mutations'}{' '}
          from the schema
        </p>

        <OperationList operations={mutations} type="mutation" />
      </div>
    </div>
  );
}
