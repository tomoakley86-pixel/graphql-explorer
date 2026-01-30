import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import TypeList from '@/components/schema/TypeList';
import { getSchemaData } from '@/lib/schemaUtils';

export default async function TypesPage() {
  const schema = await getSchemaData();
  const types = schema.types;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="text-gray-900 font-medium">Object Types</span>
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Object Types
        </h1>
        <p className="text-gray-600 mb-8">
          {types.length} {types.length === 1 ? 'type' : 'types'} from the schema
        </p>

        <TypeList types={types} />
      </div>
    </div>
  );
}
