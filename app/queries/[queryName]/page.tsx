import QueryDetail from '@/components/figma/QueryDetail';
import { getOperationByName, getSchemaData } from '@/lib/schemaUtils';

interface QueryDetailPageProps {
  params: {
    queryName: string;
  };
}

export default async function QueryDetailPage({ params }: QueryDetailPageProps) {
  const query = await getOperationByName(params.queryName, 'query');
  const schema = await getSchemaData();
  const typeNames = new Set(schema.types.map((t) => t.name));

  return (
    <QueryDetail
      query={query}
      typeNames={typeNames}
    />
  );
}
