import { NextRequest } from 'next/server';
import { getBlogs } from '@/utils/*';

// TODO implement auth
export async function POST(request: NextRequest) {
  const query = request.nextUrl.search.replace('?', '');
  const data = await getBlogs(query);
  return Response.json(data);
}
