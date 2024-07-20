import { revalidateTag } from 'next/cache';

// TODO
// Implement token auth when HTTPs is ready.
export async function POST(request: Request) {
  const data = await request.json();
  if (data.model != null) {
    switch (data.model) {
      case 'activity':
        revalidateTag('activity');
        break;
      case 'project':
        revalidateTag('project');
        break;
      case 'publication':
        revalidateTag('publication');
        break;
      case 'member':
        revalidateTag('member');
        break;
      case 'collaborator':
        revalidateTag('collaborator');
        break;
      case 'galleries':
        revalidateTag('galleries');
        break;
    }
  }
  return Response.json({});
}
