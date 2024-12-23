import { NextRequest } from 'next/server';
import { Blog } from '../../../strapi/response';
import { BlogAPI, find } from '../../../strapi/api';

// TODO implement auth
export async function POST(request: NextRequest) {
  const query = request.nextUrl.search.replace('?', '');
  const data = await find<Blog>({
    path: BlogAPI.path,
    queryString: query,
    tags: [],
  });
  return Response.json(data);
}
