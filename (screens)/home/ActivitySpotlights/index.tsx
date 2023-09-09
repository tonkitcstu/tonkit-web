'use client'
import Link from 'next/link'

import React from 'react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

export default function Activities() {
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
			{/* TODO: swiper */}
		</main>
	)
}
