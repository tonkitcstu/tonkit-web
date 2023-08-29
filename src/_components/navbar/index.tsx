'use client'
// import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import TonkitLabLOGO from '../../../public/images/tonkit-lab-logo.png'


const Navbar = () => {
    // const [menuIcon, setMenuIcon] = useState(false)

	return (
		<main>
			<div className='w-full h-[60px] bg-white sticky top-0 shadow-md'>
				<div className='container mx-auto px-4 h-full'>
					<div className='flex justify-between items-center h-full'>
						<Link href='/'>
							<Image src={TonkitLabLOGO} alt='Tonkit Lab' width={120} />
						</Link>

						<ul className='hidden md:flex gap-x-6 text-[#7E7D7D]'>
							<li className='hover:text-black'>
								<Link href='/activities'>
									<div className='text-[16px] font-medium'>Activities</div>
								</Link>
							</li>
							<li className='hover:text-black'>
								<Link href='/research'>
									<div className='text-[16px] font-medium'>Research</div>
								</Link>
							</li>
							<li className='hover:text-black'>
								<Link href='/paper'>
									<div className='text-[16px] font-medium'>Paper</div>
								</Link>
							</li>
							<li className='hover:text-black'>
								<Link href='/gallery'>
									<div className='text-[16px] font-medium'>Gallery</div>
								</Link>
							</li>
							<li className='hover:text-black'>
								<Link href='/members'>
									<div className='text-[16px] font-medium'>Members</div>
								</Link>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</main>
	)
}
export default Navbar
