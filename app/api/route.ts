import { revalidateTag } from 'next/cache'

// TODO
// Implement token auth when HTTPs is ready.
export async function POST(request: Request) {
	const data = await request.json()
	if (data.model != null) {
		switch (data.model) {
			case 'activity':
				revalidateTag('activity')
			case 'project':
				revalidateTag('project')
			case 'member':
				revalidateTag('member')
		}
	}
	return Response.json({})
}
