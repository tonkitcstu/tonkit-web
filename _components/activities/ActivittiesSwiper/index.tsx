import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'


import { Autoplay, Pagination, Navigation } from 'swiper/modules'

type SwiperProps = {
    className?: string
    images: string[]
}
export default function ActivitySwiper({className, images}: SwiperProps) {
    return(
        <main>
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
				{images.map((imageUrl, index) => (
					<SwiperSlide key={index}>
						<Image
							src={imageUrl}
							alt='Picture of the author'
							width={1170}
							height={500}
							className={className}
						/>
					</SwiperSlide>
				))}
			</Swiper>

        </main>
    )
}