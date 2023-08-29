import Image from 'next/image'
import Link from 'next/link'

const Activities = () => {
	return (
		<main>
			<div className='flex justify-between'>
				<div className='text-[25px] font-medium text-primary-blue uppercase'>
					Activity Spotlights
				</div>
				<Link
					href='/activities'
					className='text-[21px] font-medium text-primary-blue uppercase underline'
				>
					See All
				</Link>
			</div>
			<div className='mx-0 flex flex-col justify-center py-4 md:py-12'>
				<div className='flex flex-col px-0'>
					{/* image */}
					<div className='flex justify-center '>
						<div className=' rounded-[30px]'>
							<Image
								src='https://picsum.photos/seed/picsum/1170/500'
								alt='Picture of the author'
								width={1170}
								height={500}
							/>
						</div>
					</div>
				</div>
			</div>
		</main>
	)
}

export default Activities
