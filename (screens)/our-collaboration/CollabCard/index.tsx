'use client'
import React from 'react'
import { Card, Image } from '@nextui-org/react'
type CollabCardProps = {
	image: string
	alt: string
}
export default function CollabCard({ image, alt }: CollabCardProps) {
	return (
		<main>
			<Card
				isFooterBlurred
				radius='lg'
				className='border-none w-[300px] h-[128px] mt-4 mb-4'
			>
				<Image
					removeWrapper
					src={image}
					alt={alt}
					className='z-0 w-full h-full object-cover'
				/>
			</Card>
		</main>
	)
}
