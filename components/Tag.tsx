import React from 'react'
import clsx from 'clsx'

const variantMapper = {
	onGoing: 'on going',
	published: 'published',
}

type Variant = keyof typeof variantMapper

const Tag = ({ variant }: { variant: Variant }) => (
	<span
		className={clsx(
			'inline-block w-fit text-center text-[12px] text-white rounded-full px-2',
			{
				'bg-primary-orange': variant === 'published',
				'bg-primary-blue': variant === 'onGoing',
			}
		)}
	>
		{variantMapper[variant]}
	</span>
)
export default Tag
