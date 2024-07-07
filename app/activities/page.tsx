import { Suspense } from 'react'
import Loading from './loading'
import PreviewCard from '@/components/PreviewCard'
import SearchBox from '@/components/SearchBox'
import * as qs from 'qs'
import Pagination from '@/components/Pagination'

async function getActivities(queryString: string, currentPage: number) {
	const pageSize = 6
	const query = qs.stringify({
		sort: ['updatedAt:desc'],
		populate: '*',
		filters: {
			$or: [
				{ name: { $containsi: queryString } },
				{ shortDescription: { $containsi: queryString } },
			],
		},
		pagination: {
			pageSize: pageSize,
			page: currentPage,
		},
	})

	const url = new URL('/api/activities', process.env.BACKEND_URL)
	url.search = query

	const res = await fetch(url.href, { next: { tags: ['activity'] } })
	if (!res.ok) {
		throw new Error('Failed to fetch data')
	}
	return res.json()
}

interface SearchParamsProps {
	searchParams?: {
		page?: string
		query?: string
	}
}

const Activity = async ({ searchParams }: Readonly<SearchParamsProps>) => {
	const query = searchParams?.query ?? ''
	const currentPage = Number(searchParams?.page) || 1

	const { data, meta } = await getActivities(query, currentPage)
	const activities = data

	const activitieComponents = []
	for (let i = 0; i < activities.length; i++) {
		const activityAttr = activities[i].attributes

		const id = activities[i].id
		const name = activityAttr.name
		const shortDescription = activityAttr.shortDescription
		const updatedDateString = toUpdateDateString(activityAttr.updatedAt)
		const href = '/activities/' + id

		let imageSrc = ''
		if (activityAttr.coverImage.data != null) {
			imageSrc =
				process.env.BACKEND_URL + activityAttr.coverImage.data.attributes.url
		}
		activitieComponents.push(
			activityComponent(
				id,
				name,
				shortDescription,
				imageSrc,
				updatedDateString,
				href
			)
		)
	}

	const activitiesBox = (
		<div
			className={`grid grid-cols-1 gap-5 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 md:gap-10`}
		>
			{activitieComponents.length > 0 ? (
				activitieComponents
			) : (
				<div>activity not found</div>
			)}
		</div>
	)

	return (
		<div>
			<div className=''>
				<div className='mb-20 flex justify-end'>
					<SearchBox placeholder='Search activities'></SearchBox>
				</div>
				<div className='mb-20'>
					<Suspense fallback={<Loading />}>{activitiesBox}</Suspense>
				</div>
			</div>
			<div className='flex justify-center mb-20'>
				<Pagination
					currentPage={meta.pagination.page}
					pageCount={meta.pagination.pageCount}
				></Pagination>
			</div>
		</div>
	)
}

function activityComponent(
	id: string,
	name: string,
	shortDescription: string,
	imageSrc: string,
	updatedDate: string,
	href: string
) {
	return (
		<PreviewCard
			key={id}
			name={name}
			shortDescription={shortDescription}
			imageSrc={imageSrc}
			updatedDate={updatedDate}
			href={href}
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
