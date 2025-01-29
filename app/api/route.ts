import { revalidateTag } from 'next/cache';
import {
  BlogAPI,
  CollaboratorAPI,
  MemberAPI,
  ProjectAPI,
  PublicationAPI,
} from '../../strapi/api';

// TODO
// Implement token auth when HTTPs is ready.
export async function POST(request: Request) {
  const data = await request.json();
  if (data.model != null) {
    switch (data.model) {
      case BlogAPI.validateTag:
        revalidateTag(BlogAPI.validateTag);
        break;
      case ProjectAPI.validateTag:
        revalidateTag(ProjectAPI.validateTag);
        revalidateTag(MemberAPI.validateTag);
        break;
      case PublicationAPI.validateTag:
        revalidateTag(PublicationAPI.validateTag);
        revalidateTag(MemberAPI.validateTag);
        break;
      case MemberAPI.validateTag:
        revalidateTag(MemberAPI.validateTag);
        break;
      case CollaboratorAPI.validateTag:
        revalidateTag(CollaboratorAPI.validateTag);
        break;
    }
  }
  return Response.json({});
}
