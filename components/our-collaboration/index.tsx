'use client'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/grid'
import 'swiper/css/pagination'

// import required modules
import { Grid, Pagination } from 'swiper/modules'
import CollabCard from './CollabCard'

export default function OurCoollaboration() {
	// TODO: fetch data from API
	// demo data
	const data = [
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
		{
			image: 'https://dummyimage.com/300x128/000/fff',
			alt: 'dummy image',
		},
	]
	return (
		<main>
			<div className='flex justify-center'>
				<div className=' text-primary-blue text-[clamp(1.125rem,0.607rem+2.21vw,2.375rem)] font-medium uppercase'>
					Our collaboration
				</div>
			</div>
			<div className='mt-4 '>
				<Swiper
					slidesPerView={1}
					grid={{
						rows: 2,
						fill: 'row',
					}}
					spaceBetween={20}
					pagination={{
						clickable: true,
					}}
					breakpoints={{
						375: {
							slidesPerView: 1,
							spaceBetween: 60,
						},
						640: {
							slidesPerView: 3,
							spaceBetween: 10,
						},
						768: {
							slidesPerView: 2,
							spaceBetween: 90,
						},
						1024: {
							slidesPerView: 3,
							spaceBetween: 50,
						},
					}}
					modules={[Grid, Pagination]}
					className='mySwiper'
				>
					{data?.map((item, index) => (
						<SwiperSlide key={index}>
							<CollabCard image={item.image} alt={item.alt} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</main>
	)
}
