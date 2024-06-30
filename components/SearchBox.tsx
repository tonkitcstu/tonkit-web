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
		<div className=''>
			<input
				className='bg-white border border-[#7E7D7D] w-[250px] lg:w-[370px] h-[40px] lg:h-12 px-10 pr-10 rounded-full text-sm focus:outline-none'
				placeholder={placeholder}
				onChange={(e) => {
					handleSearch(e.target.value)
				}}
				defaultValue={searchParams.get('query')?.toString()}
			/>
			<button
				type='submit'
				className='absolute left-4 top-0 lg:top-1 mt-3 mr-4'
			></button>
		</div>
	)
}

export default SearchBox
