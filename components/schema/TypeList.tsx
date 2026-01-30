import Link from 'next/link';
import { Box, ChevronRight } from 'lucide-react';
import type { ObjectType } from '@/types/schema';

interface TypeListProps {
  types: ObjectType[];
}

export default function TypeList({ types }: TypeListProps) {
  if (types.length === 0) {
    return (
      <p className="text-gray-600">No object types found.</p>
    );
  }

  const sorted = [...types].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-3">
      {sorted.map((type) => (
        <Link
          key={type.name}
          href={`/types/${type.name}`}
          className="flex items-center gap-4 w-full text-left bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-gray-300 transition-all group"
        >
          <div className="p-2.5 rounded-lg border bg-purple-50 text-purple-600 border-purple-200 shrink-0">
            <Box className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="font-mono font-semibold text-gray-900 group-hover:text-blue-600">
                {type.name}
              </span>
              <span className="text-sm text-gray-500 shrink-0">
                {type.fields.length} {type.fields.length === 1 ? 'field' : 'fields'}
              </span>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">
              {type.description || 'No description.'}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
        </Link>
      ))}
    </div>
  );
}
