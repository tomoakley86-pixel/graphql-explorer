import HomePageContent from '@/components/home/HomePageContent';
import { getSchemaData, getSchemaMetadata } from '@/lib/schemaUtils';

export default async function HomePage() {
  const schema = await getSchemaData();
  const metadata = getSchemaMetadata();

  return (
    <HomePageContent
      queriesCount={schema.stats.queries}
      mutationsCount={schema.stats.mutations}
      objectTypesCount={schema.stats.types}
      lastUpdated={metadata.lastUpdated}
      version={metadata.version}
    />
  );
}
