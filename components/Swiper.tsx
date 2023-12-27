import React from 'react'

import { Swiper as ReactSwiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'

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
