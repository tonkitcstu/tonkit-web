import React from 'react'
import Activities from '../../_components/activities'
import CurrentResearch from '../current-research'
import OurCoollaboration from '../our-collaboration'
const Home = () => {
	
	return (
		// FIXME: Tailwind classes are not working in storybook
		<main className=''>
			{/* Hero Text */}
			<div className='flex-1 pt-36 padding-x text-center'>
				<div className='  text-[clamp(2.813rem,0.767rem+8.729vw,7.75rem)] tracking-[2.48px] font-medium text-primary-blue'>
					TONKIT <span className='text-primary-orange'>LAB</span>
				</div>
				<p className='text-[clamp(1rem,0.767rem+0.994vw,1.563rem)] text-[#243763] opacity-[90%] '>
					The internet of things, cloud, Networking <br />
					and knowledge using. Information technology lab
				</p>
			</div>
			<section className=' p-6 mt-20 lg:mt-52'>
				<Activities />
			</section>
			<section className=' p-6 mt-20 lg:mt-52'>
				<CurrentResearch />
			</section>
			<section className=' p-6 mt-20 lg:mt-52'>
				<OurCoollaboration />
			</section>
		</main>
	)
}

export default Home
