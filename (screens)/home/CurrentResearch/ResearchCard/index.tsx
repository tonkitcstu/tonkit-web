'use client'
import React from 'react'
import { Card, CardHeader, CardBody, Image } from '@nextui-org/react'

type ResearchCardProps = {
	title: string
	description: string
	image: string
	link: string
}

export default function ResearchCard({
	title,
	description,
	image,
	link,
}: ResearchCardProps) {
	return (
		<main>
			<Card
				className='py-4 mt-4 mb-4  w-[clamp(13.125rem,8.981rem+17.68vw,23.125rem)] h-[clamp(23.438rem,21.521rem+8.177vw,28.063rem)]'
				isPressable
				onClick={() => window.open(link, '_blank')}
			>
				<CardHeader className='flex-col items-center'>
					<Image alt='Card background' className='object-cover' src={image} />
				</CardHeader>
				<CardBody className='overflow-visible py-2'>
					<h3 className=' uppercase font-medium text-[clamp(1.125rem,0.866rem+1.105vw,1.75rem)]'>{title}</h3>
					<h4 className='font-medium text-[clamp(1rem,0.871rem+0.552vw,1.313rem)] text-[#7E7D7D]'>
						{description}
					</h4>
				</CardBody>
			</Card>
		</main>
	)
}
