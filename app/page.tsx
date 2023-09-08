import React from 'react'
import Home from '../_components/home'
import Activities from '../_components/activities'
import CurrentResearch from '../_components/current-research'
import OurCoollaboration from '../_components/our-collaboration'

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
