import type { Example } from '@/types/schema';
import GraphQLExampleQuery from '@/components/docs/GraphQLExampleQuery';

interface ExampleQueriesProps {
  examples: Example[];
  sectionTitle?: string;
}

export default function ExampleQueries({
  examples,
  sectionTitle = 'Example Queries',
}: ExampleQueriesProps) {
  if (!examples || examples.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">{sectionTitle}</h2>
      {examples.map((example, index) => (
        <GraphQLExampleQuery
          key={`${example.title}-${index}`}
          title={example.title}
          description={example.description}
          code={example.code}
          showCopyButton
        />
      ))}
    </div>
  );
}
