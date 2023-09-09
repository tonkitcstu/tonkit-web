import React from 'react'

// Import Swiper React components
import { Swiper as ReactSwiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

// import required modules
import { Pagination } from 'swiper/modules'

type SwiperProps<T> = {
	items: Array<T>
}

const Swiper = ({ items }: SwiperProps<string>) => (
	<ReactSwiper>
		<SwiperSlide></SwiperSlide>
	</ReactSwiper>
)

export default Swiper
