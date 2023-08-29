import Activities from '@/(screens)/activities/page'
import Home from '@/(screens)/home/page'

export default function App() {
	return (
		<main className='container flex flex-col px-6 xl:max-w-screen-xl'>
			<section>
				<Home />
			</section>
			<section className=' p-6 mt-52'>
				<Activities />
			</section>
		</main>
	)
}
