const SearchBox = () => {
	return (
		<div className=' relative w-full text-[#7E7D7D]'>
			<input className='bg-white border border-[#7E7D7D] w-[250px] lg:w-[370px] h-[40px] lg:h-12 px-10 pr-10 rounded-full text-sm focus:outline-none' placeholder="Search here.." />
			<button type='submit' className='absolute left-4 top-0 lg:top-1 mt-3 mr-4'>
				<svg
					className='h-5 w-5 fill-current'
					xmlns='http://www.w3.org/2000/svg'
					viewBox='0 0 20 20'
				>
					<path
						fillRule='evenodd'
						d='M13.53 14.47a8 8 0 111.414-1.414l3.96 3.96a1 1 0 01-1.414 1.414l-3.96-3.96zM8 14a6 6 0 100-12 6 6 0 000 12z'
						clipRule='evenodd'
					/>
				</svg>
			</button>
		</div>
	)
}

export default SearchBox
