'use client'
import { Attributes as TActivity } from '../../utils/rest/activities/GetActivities'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules'
import { HiMiniChevronLeft, HiMiniChevronRight } from 'react-icons/hi2'

import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

import Image from 'next/image'

type SwiperProps = {
	items: TtestProps[]
}

type TtestProps = {
	imageUrl: string
	title: string,
    description: string
}

export default function CustomSwiper({ items }: SwiperProps) {
	// export default function CustomSwiper({ Activity }: {
	//     Activity: TActivity | undefined
	//  }) {
	return (
		<Swiper
			className='h-[500px] w-full'
			pagination={{
				el: '.swiper-pagination',
				dynamicBullets: true,
				bulletClass: 'swiper-pagination-bullet !bg-black',
			}}
			navigation={{
				prevEl: '.swiper-button-prev',
				nextEl: '.swiper-button-next',
			}}
			loop
			autoplay={{
				delay: 3000,
				disableOnInteraction: true,
			}}
			fadeEffect={{
				crossFade: true,
			}}
			spaceBetween={30}
			effect={'fade'}
			modules={[Pagination, Navigation, Autoplay, EffectFade]}
		>
			{items.map((item, index) => (
				<SwiperSlide key={index} className='!flex relative'>
					<div className='h-full w-full relative group'>
						<Image
							src={item.imageUrl}
							alt='image activity'
							fill
							className='object-cover rounded-[30px]'
						/>
						<div className='absolute  hidden group-hover:flex opacity-0 hover:opacity-100 transition-opacity duration-300 bg-black w-full h-full rounded-[30px] bg-opacity-50'>
							<div className='absolute bottom-0 left-0 p-12  text-white'>
								<h3 className='text-[25px]'>{item.title}</h3>
                                <h3 className='text-[25px]'>{item.description}</h3>
							</div>
						</div>
					</div>
				</SwiperSlide>
			))}

			<button
				className='swiper-button-prev !p-10 !rounded-full !shadow !bg-white !opacity-80 hover:!opacity-60 !duration-300 !text-black-600'
				aria-label='Previous slide'
			/>

			<button
				className='swiper-button-next !p-10 !rounded-full !shadow !bg-white !opacity-80 hover:!opacity-60 duration-300 !text-black-600'
				aria-label='Previous slide'
			/>

			<div className='relative -mt-4'>
				<div className='swiper-pagination absolute !-bottom-2 z-10 text-center transition-opacity !duration-300' />
			</div>
		</Swiper>
	)
}
