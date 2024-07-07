'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'

const SearchBox = ({ placeholder }: { placeholder: string }) => {
	const searchParams = useSearchParams()
	const { replace } = useRouter()
	const pathname = usePathname()

	const handleSearch = useDebouncedCallback((term: string) => {
		console.log(term)
		const params = new URLSearchParams(searchParams)
		params.set('page', '1')

		if (term) {
			params.set('query', term)
		} else {
			params.delete('query')
		}

		replace(`${pathname}?${params.toString()}`)
	}, 500)

	return (
		<div className='w-80 h-12 border-2 border-blue-700 rounded-md'>
			<div className='flex m-2'>
				<svg
					className='w-7 h-7 mr-2 text-gray-800 dark:text-white'
					aria-hidden='true'
					xmlns='http://www.w3.org/2000/svg'
					width='24'
					height='24'
					fill='none'
					viewBox='0 0 24 24'
				>
					<path
						className='stroke-blue-700'
						stroke='currentColor'
						stroke-linecap='round'
						stroke-width='2'
						d='m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'
					/>
				</svg>
				<input
					className='outline-none text-blue-700 w-full'
					placeholder={placeholder}
					onChange={(e) => {
						handleSearch(e.target.value)
					}}
					defaultValue={searchParams.get('query')?.toString()}
				/>
				<button type='submit' className=''></button>
			</div>
		</div>
	)
}

export default SearchBox
