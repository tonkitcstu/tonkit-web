import { Suspense } from 'react'
import Loading from './loading'
import PreviewCard from '@/components/PreviewCard'
import SearchBox from '@/components/SearchBox'
import * as qs from 'qs'

async function getActivities(queryString: string) {
	const query = qs.stringify({
		sort: ['updatedAt:desc'],
		populate: '*',
		pagination: {
			pageSize: 6,
		},
		filters: {
			$or: [
				{ name: { $containsi: queryString } },
				{ shortDescription: { $containsi: queryString } },
			],
		},
	})

	const url = new URL('/api/activities', process.env.HOST)
	url.search = query

	const res = await fetch(url.href)
	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}
	return res.json()
}

interface SearchParamsProps {
	searchParams?: {
		query?: string
	}
}

const Activity = async ({ searchParams }: Readonly<SearchParamsProps>) => {
	const query = searchParams?.query ?? ''

	const res = await getActivities(query)
	const activities = res['data']

	const activitieComponents = []
	for (let i = 0; i < activities.length; i++) {
		const activityAttr = activities[i].attributes

		const id = activities[i].id
		const name = activityAttr.name
		const shortDescription = activityAttr.shortDescription
		const updatedDateString = toUpdateDateString(activityAttr.updatedAt)

		let imageSrc = ''
		if (activityAttr.coverImage.data != null) {
			imageSrc = process.env.HOST + activityAttr.coverImage.data.attributes.url
		}
		activitieComponents.push(
			activityComponent(id, name, shortDescription, imageSrc, updatedDateString)
		)
	}

	return (
		<div>
			<div className='flex justify-end mb-10 md:ml-10 md:mr-10'>
				<SearchBox placeholder='Search activities'></SearchBox>
			</div>
			<div className='flex justify-center'>
				<Suspense fallback={<Loading />}>
					<div className='grid grid-cols-1 gap-5 mb-20 ml-5 mr-5 lg:grid-cols-3 md:grid-cols-2 md:gap-10 md:ml-10 md:mr-10'>
						{activitieComponents}
					</div>
				</Suspense>
			</div>
		</div>
	)
}

function activityComponent(
	id: string,
	name: string,
	shortDescription: string,
	imageSrc: string,
	updatedDate: string
) {
	return (
		<PreviewCard
			key={id}
			Name={name}
			ShortDescription={shortDescription}
			ImageSrc={imageSrc}
			UpdatedDate={updatedDate}
		></PreviewCard>
	)
}

// TODO
// Need unit test and make this as utility function
function toUpdateDateString(updatedAt: string) {
	const months = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec',
	]

	const date = new Date(updatedAt)
	const day = String(date.getDate()).padStart(2, '0')
	const month = months[date.getMonth()]
	const year = date.getFullYear()

	return `${day} ${month} ${year}`
}

export default Activity
