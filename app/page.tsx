import ActivityCarousel from '@/components/ActivityCarousel'
import CollaborationCarousel from '@/components/CollaborationCarousel'
import ContactSection from '@/components/Contact'
import Hero from '@/components/Hero'
import ResearchCarousel from '@/components/ResearchCarousel'

const Home = () => {
	return (
		<main className='flex flex-col'>
			<section className='container flex flex-col gap-4 p-6 lg:gap-2 lg:pb-14'>
				<Hero />
			</section>

			<section className='container flex flex-col p-6 pt-12'>
				{/* TODO: Add Suspense fall back skeleton here */}
				<ActivityCarousel />
			</section>

			<section className='container flex flex-col p-6 pt-12'>
				{/* TODO: Add Suspense fall back skeleton here */}
				<ResearchCarousel />
			</section>

			<section className='container flex flex-col p-6 pt-12'>
				{/* TODO: Add Suspense fall back skeleton here */}
				<CollaborationCarousel />
			</section>

			<section className='container flex flex-col p-6 pt-12'>
				{/* TODO: Add Suspense fall back skeleton here */}
				<ContactSection />
			</section>
		</main>
	)
}

export default Home
