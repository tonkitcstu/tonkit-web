'use client'
import Image from 'next/image'
import Link from 'next/link'

import React, { useRef, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import './styles.css'

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

export default function Activities() {
	const randomImageURLs = Array.from(
		{ length: 20 },
		(_, index) => `https://picsum.photos/id/${index}/1170/500`
	)
	return (
		<main>
			<div className='flex justify-between mb-2'>
				<div className='text-[clamp(0.813rem,0.502rem+1.326vw,1.563rem)] font-medium text-primary-blue uppercase'>
					Activity Spotlights
				</div>
				<Link
					href='/activities'
					className='text-[clamp(0.813rem,0.605rem+0.884vw,1.313rem)] font-medium text-primary-blue uppercase underline'
				>
					See All
				</Link>
			</div>
			<Swiper
				spaceBetween={30}
				centeredSlides={true}
				autoplay={{
					delay: 2500,
					disableOnInteraction: false,
				}}
				pagination={{
					clickable: true,
					dynamicBullets: true,
				}}
				navigation={true}
				modules={[Autoplay, Pagination, Navigation]}
				className='mySwiper'
			>
				{randomImageURLs.map((imageUrl, index) => (
					<SwiperSlide key={index}>
						<Image
							src={imageUrl}
							alt='Picture of the author'
							width={1170}
							height={500}
							className='rounded-[clamp(0.625rem,0.107rem+2.21vw,1.875rem)]'
						/>
					</SwiperSlide>
				))}
			</Swiper>
		</main>
	)
}
