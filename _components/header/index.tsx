'use client'
import React from 'react'
import { Link as NextUILink } from '@nextui-org/link'
import {
	Navbar,
	NavbarBrand,
	NavbarContent,
	NavbarItem,
	NavbarMenu,
	NavbarMenuItem,
	NavbarMenuToggle,
} from '@nextui-org/navbar'
import Image from 'next/image'
import { useState } from 'react'

const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	return (
		<header>
			<Navbar isBordered onMenuOpenChange={setIsMenuOpen} maxWidth='xl'>
				<NavbarContent>
					<NavbarMenuToggle
						aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
						className='sm:hidden'
					/>
					<NavbarBrand>
						<NextUILink href='/'>
							<Image
								src='/tonkit-lab-logo.png'
								alt={'Tonkit Lab Logo'}
								width={120}
								height={0}
							/>
						</NextUILink>
					</NavbarBrand>
				</NavbarContent>

				<NavbarContent className='hidden gap-4 xl:flex' justify='end'>
					<NavbarItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/Home/Activities'
						>
							Activities
						</NextUILink>
					</NavbarItem>
					<NavbarItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/research'
						>
							Research
						</NextUILink>
					</NavbarItem>
					<NavbarItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/paper'
						>
							Paper
						</NextUILink>
					</NavbarItem>
					<NavbarItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/gallery'
						>
							Gallery
						</NextUILink>
					</NavbarItem>
					<NavbarItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/members'
						>
							Members
						</NextUILink>
					</NavbarItem>
				</NavbarContent>

				{/* for mobile layout */}
				<NavbarMenu>
					<NavbarMenuItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/activities'
						>
							Activities
						</NextUILink>
					</NavbarMenuItem>
					<NavbarMenuItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/research'
						>
							Research
						</NextUILink>
					</NavbarMenuItem>
					<NavbarMenuItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/paper'
						>
							Paper
						</NextUILink>
					</NavbarMenuItem>
					<NavbarMenuItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/gallery'
						>
							Gallery
						</NextUILink>
					</NavbarMenuItem>
					<NavbarMenuItem>
						<NextUILink
							className='font-medium'
							color='foreground'
							href='/members'
						>
							Members
						</NextUILink>
					</NavbarMenuItem>
				</NavbarMenu>
			</Navbar>
		</header>
	)
}

export default Header
// FIXME: logo image error can't use src='../../public/images/tonkit-lab-logo.png'
