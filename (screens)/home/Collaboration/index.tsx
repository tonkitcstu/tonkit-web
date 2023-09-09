'use client'
import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/grid'
import 'swiper/css/pagination'

import { Grid, Pagination } from 'swiper/modules'
import CollaborationCard from './CollaborationCard'

export default function OurCoollaboration() {
	// TODO: fetch data from API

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
					<SwiperSlide>
						<CollaborationCard
							image='https://dummyimage.com/300x128/000/fff'
							alt='dummy image'
						/>
					</SwiperSlide>
				</Swiper>
			</div>
		</main>
	)
}
