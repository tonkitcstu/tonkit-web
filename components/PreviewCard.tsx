import Image from 'next/image'

interface PreviewCardProps {
	name: string
	imageSrc: string
	shortDescription: string
	updatedDate: string
	href: string
}

const PreviewCard: React.FunctionComponent<PreviewCardProps> = (props) => {
	return (
		<div className='relative w-80  h-[28rem] overflow-hidden rounded-lg shadow-lg hover:shadow-md hover:bg-gray-100'>
			<div className='relative h-48 w-full'>
				<Image
					src={props.imageSrc}
					alt='No Image'
					layout='fill'
					objectFit='cover'
				/>
			</div>

			<div className='pt-4  pl-4'>
				<time className='text-sm text-black-400'>{props.updatedDate}</time>
			</div>

			<div className='pr-4 pl-4 content-center border-1 border-gray-300 border-t-transparent rounded-b-lg'>
				<h1 className='text-xl font-bold text-black-700'>{props.name}</h1>
				<p className='text-md text-black-600 line-clamp-3'>
					{props.shortDescription}
				</p>
			</div>

			<a
				href={props.href}
				className='absolute bottom-0 left-0 p-4 text-blue-800 hover:text-blue-600'
			>
				Read more
			</a>
		</div>
	)
}

export default PreviewCard
