import { NextRequest } from 'next/server';
import { getProjects } from '@/utils/*';

// TODO implement auth
export async function POST(request: NextRequest) {
  const query = request.nextUrl.search.replace('?', '');
  const data = await getProjects(query);
  return Response.json(data);
}
