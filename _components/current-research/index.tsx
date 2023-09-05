'use client'
import { Link } from '@nextui-org/react'
import { Card, CardHeader, CardBody, Image } from '@nextui-org/react'
import ResearchCard from './research-card'

import React, { useRef, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

const CurrentResearch = () => {
	// TODO: fetch data from API

	return (
		<main>
			<div className='flex justify-between mb-2'>
				<div className='text-[clamp(0.813rem,0.502rem+1.326vw,1.563rem)] font-medium text-primary-blue uppercase'>
					CURRENT RESEARCH
				</div>
				<Link
					href='/research'
					className='text-[clamp(0.813rem,0.605rem+0.884vw,1.313rem)] font-medium text-primary-blue uppercase underline'
				>
					See All
				</Link>
			</div>
			<Swiper
				slidesPerView={1}
				spaceBetween={10}
				pagination={{
					clickable: true,
				}}
				breakpoints={{
					375: {
						slidesPerView: 1,
						spaceBetween: 60,
					},
					640: {
						slidesPerView: 2,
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
				modules={[Pagination]}
				className='mySwiper'
			>
				<SwiperSlide>
					<ResearchCard
						title='Title'
						description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
						image='https://dummyimage.com/370x232/000/fff'
						link='/'
					/>
				</SwiperSlide>
			</Swiper>
		</main>
	)
}

export default CurrentResearch
