import { NextRequest } from 'next/server';
import { PublicationAPI, find } from '../../../strapi/api';
import { Publication } from '../../../strapi/response';

// TODO implement auth
export async function POST(request: NextRequest) {
  const query = request.nextUrl.search.replace('?', '');
  const data = await find<Publication>({
    path: PublicationAPI.path,
    queryString: query,
    tags: [],
  });
  return Response.json(data);
}
