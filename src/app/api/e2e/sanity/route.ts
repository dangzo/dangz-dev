import { NextResponse } from 'next/server';
import { getE2EPageCopy } from '@/test-support/e2e/page-copy-fixtures';
import { getE2EFeaturedPost, getE2EGraphQLResponse } from '@/test-support/e2e/sanity-fixtures';

interface GraphQLRequestBody {
  operationName?: unknown;
  query?: unknown;
  variables?: unknown;
}

export function GET(request: Request) {
  if (process.env.E2E_FIXTURES !== 'true') {
    return new NextResponse(null, { status: 404 });
  }

  const section = new URL(request.url).searchParams.get('pageCopy');
  if (section === 'global' || section === 'home' || section === 'about') {
    return NextResponse.json(process.env.E2E_PAGE_COPY === 'true' ? getE2EPageCopy(section) : null);
  }

  return NextResponse.json(getE2EFeaturedPost());
}

export async function POST(request: Request) {
  if (process.env.E2E_FIXTURES !== 'true') {
    return new NextResponse(null, { status: 404 });
  }

  const body = await request.json() as GraphQLRequestBody;

  if (typeof body.operationName !== 'string' || typeof body.query !== 'string') {
    return NextResponse.json({ errors: [{ message: 'Invalid GraphQL request.' }] }, { status: 400 });
  }

  try {
    const variables = body.variables && typeof body.variables === 'object' && !Array.isArray(body.variables)
      ? body.variables as Record<string, unknown>
      : undefined;
    const perspective = new URL(request.url).searchParams.get('perspective') === 'previewDrafts'
      ? 'previewDrafts'
      : 'published';

    return NextResponse.json({
      data: getE2EGraphQLResponse({ operationName: body.operationName, query: body.query, variables, perspective }),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to create E2E GraphQL response.';

    return NextResponse.json({ errors: [{ message }] }, { status: 400 });
  }
}
