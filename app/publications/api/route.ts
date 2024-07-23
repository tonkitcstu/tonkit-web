import { NextRequest } from 'next/server';
import { getPublications } from '@/utils/*';

// TODO implement auth
export async function POST(request: NextRequest) {
  const query = request.nextUrl.search.replace('?', '');
  const data = await getPublications(query);
  return Response.json(data);
}
