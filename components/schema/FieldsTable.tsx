// components/schema/FieldsTable.tsx
import Link from 'next/link';
import { Field } from '@/types/schema';

interface FieldsTableProps {
  fields: Field[];
}

export default function FieldsTable({ fields }: FieldsTableProps) {
  // Check if a type is a reference to another type (clickable)
  const isTypeReference = (type: string) => {
    return !['String', 'Int', 'Float', 'Boolean', 'ID', 'DateTime', 'Date'].includes(
      type.replace(/[\[\]!]/g, '')
    );
  };

  const getCleanTypeName = (type: string) => {
    return type.replace(/[\[\]!]/g, '');
  };

  return (
    <div>
      <h2>Fields</h2>
      <table>
        <thead>
          <tr>
            <th>Field Name</th>
            <th>Type</th>
            <th>Nullable</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field) => {
            const cleanType = getCleanTypeName(field.type);
            const isReference = isTypeReference(field.type);

            return (
              <tr key={field.name}>
                <td>{field.name}</td>
                <td>
                  {isReference ? (
                    <Link href={`/types/${cleanType}`}>
                      {field.type}
                    </Link>
                  ) : (
                    field.type
                  )}
                </td>
                <td>
                  {field.nullable ? '✓ Nullable' : '⊗ Non-null'}
                </td>
                <td>{field.description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
