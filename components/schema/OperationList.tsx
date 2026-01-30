import Link from 'next/link';
import { FileText, Edit, ChevronRight } from 'lucide-react';
import type { Operation } from '@/types/schema';

interface OperationListProps {
  operations: Operation[];
  type: 'query' | 'mutation';
}

export default function OperationList({ operations, type }: OperationListProps) {
  const label = type === 'query' ? 'queries' : 'mutations';

  if (operations.length === 0) {
    return <p className="text-gray-600">No {label} found.</p>;
  }

  const sorted = [...operations].sort((a, b) => a.name.localeCompare(b.name));
  const Icon = type === 'query' ? FileText : Edit;
  const iconClasses =
    type === 'query'
      ? 'bg-blue-50 text-blue-600 border-blue-200'
      : 'bg-green-50 text-green-600 border-green-200';

  return (
    <div className="space-y-3">
      {sorted.map((op) => (
        <Link
          key={op.name}
          href={`/${type === 'query' ? 'queries' : 'mutations'}/${op.name}`}
          className="flex items-center gap-4 w-full text-left bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-gray-300 transition-all group"
        >
          <div
            className={`p-2.5 rounded-lg border shrink-0 ${iconClasses}`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="font-mono font-semibold text-gray-900 group-hover:text-blue-600">
                {op.name}
              </span>
              <span className="text-sm text-gray-500 shrink-0">
                {op.fields.length} {op.fields.length === 1 ? 'field' : 'fields'}
              </span>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">
              {op.description || 'No description.'}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
        </Link>
      ))}
    </div>
  );
}
