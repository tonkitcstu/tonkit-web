import Contract from '@/components/Contract'
import Footer from '@/components/Footer'

const Home = () => {
	return (
		<main className=' flex flex-col'>
			<section className='container flex flex-col p-6'>
				<Contract />
			</section>
			<div className='absolute inset-x-0 bottom-0'>
				<Footer />
			</div>
		</main>
	)
}

export default Home
