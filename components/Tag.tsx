import clsx from 'clsx'

const statusMapper = {
	onGoing: 'on going',
	published: 'published',
}

type Status = keyof typeof statusMapper

const Tag = ({ status }: { status: Status }) => (
	<span
		className={clsx(
			'inline-block w-fit text-center text-[12px] text-white rounded-full px-2',
			{
				'bg-carot': status === 'published',
				'bg-blue': status === 'onGoing',
			}
		)}
	>
		{statusMapper[status]}
	</span>
)
export default Tag
