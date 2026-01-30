// app/mutations/[mutationName]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import FieldsTable from '@/components/schema/FieldsTable';
import { getOperationByName } from '@/lib/schemaUtils';

interface MutationDetailPageProps {
  params: {
    mutationName: string;
  };
}

export default async function MutationDetailPage({ params }: MutationDetailPageProps) {
  const mutation = await getOperationByName(params.mutationName, 'mutation');

  if (!mutation) {
    notFound();
  }

  return (
    <div>
      <Link href="/mutations">← Back</Link>

      <div>
        <div>
          <span>Mutation</span>
          <h1>{mutation.name}</h1>
        </div>
        <p>{mutation.description}</p>
      </div>

      <FieldsTable fields={mutation.fields} />
    </div>
  );
}
