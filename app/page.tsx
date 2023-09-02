import Activities from '@/components/activities'
import CurrentResearch from '@/components/current-research'
import Home from '@/components/home'
import OurCoollaboration from '@/components/our-collaboration'
export default function App() {
	return (
		<main className='container flex flex-col px-6 xl:max-w-screen-xl'>
			<section>
				<Home />
			</section>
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
