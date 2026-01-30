// components/schema/RelatedTypes.tsx
import Link from 'next/link';

interface RelatedTypesProps {
  types: string[];
}

export default function RelatedTypes({ types }: RelatedTypesProps) {
  if (!types || types.length === 0) {
    return null;
  }

  return (
    <div>
      <h2>Related Types</h2>
      <div>
        {types.map((type) => (
          <Link key={type} href={`/types/${type}`}>
            {type}
          </Link>
        ))}
      </div>
    </div>
  );
}
