'use client'
import React,{useState} from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Tonkitlogo from '../../../public/images/tonkit-lab-logo.png'
const Header = () => {
	const [navbar, setNavbar] = useState(false);
    return (
      <header>
        <nav className="w-full bg-white fixed top-0 left-0 right-0 z-10 md:h-[70px] border border-b-1 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
          <div className="justify-between px-4 mx-auto lg:max-w-7xl md:items-center md:flex md:px-8">
            <div>
              <div className="flex items-center justify-between py-3 md:py-5 md:block">
                {/* LOGO */}
                <Link href="/">
                  <Image
                    src={Tonkitlogo}
                    alt="Tonkit Lab"
                    width={60}
                    height={60}
                    className="cursor-pointer"  
                    />
                </Link>
          
                <div className="md:hidden">
                  <button
                    className=""
                    onClick={() => setNavbar(!navbar)}
                  >
                    {navbar ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                      </svg>
                      
                    )}
                  </button>
                </div>
              </div>
            </div>
            <div>
              <div
                className={`flex-1 justify-self-center pb-3 mt-8 md:block md:pb-0 md:mt-0 ${
                  navbar ? 'p-12 md:p-0 block' : 'hidden'
                }`}
              >
                <ul className="h-screen md:h-auto items-center justify-center md:mt-2 md:flex ">
                  <li className="pb-6 text-[21px] text-[#7E7D7D] py-2 md:px-6 text-center md:border-b-0   md:hover:text-gray-500 md:hover:bg-transparent">
                    <Link href="#about" onClick={() => setNavbar(!navbar)}>
                      Activities
                    </Link>
                  </li>
                  <li className="pb-6 text-[21px] text-[#7E7D7D] py-2 px-6 text-center  md:border-b-0   md:hover:text-gray-500 md:hover:bg-transparent">
                    <Link href="#" onClick={() => setNavbar(!navbar)}>
                    Research
                    </Link>
                  </li>
                  <li className="pb-6 text-[21px] text-[#7E7D7D] py-2 px-6 text-center  md:border-b-0   md:hover:text-gray-500 md:hover:bg-transparent">
                    <Link href="#" onClick={() => setNavbar(!navbar)}>
                    Papers
                    </Link>
                  </li>
                  <li className="pb-6 text-[21px] text-[#7E7D7D] py-2 px-6 text-center  md:border-b-0   md:hover:text-gray-500 md:hover:bg-transparent">
                    <Link href="#" onClick={() => setNavbar(!navbar)}>
                    Gallery
                    </Link>
                  </li>
                  <li className="pb-6 text-xl text-[#7E7D7D] py-2 px-6 text-center  md:border-b-0   md:hover:text-gray-500 md:hover:bg-transparent">
                    <Link href="#" onClick={() => setNavbar(!navbar)}>
                    Members
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </nav>
      </header>
    );
}

export default Header
