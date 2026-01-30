import { NextResponse } from 'next/server';
import { getSchemaData } from '@/lib/schemaUtils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const schema = await getSchemaData();
    const payload = {
      queries: schema.queries ?? [],
      mutations: schema.mutations ?? [],
      types: schema.types ?? [],
      stats: schema.stats ?? {
        queries: schema.queries?.length ?? 0,
        mutations: schema.mutations?.length ?? 0,
        types: schema.types?.length ?? 0,
        examples: 0,
      },
    };
    return NextResponse.json(payload);
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    const stack = e instanceof Error ? e.stack : undefined;
    console.error('[GET /api/schema]', message, stack);
    return NextResponse.json(
      { error: 'Failed to load schema', details: message },
      { status: 500 }
    );
  }
}
