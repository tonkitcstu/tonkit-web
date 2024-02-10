import NavbarLink from "./NavbarLink"

interface NavbarLinkProps extends React.PropsWithChildren {
  href: string
}

const Navbar: React.FunctionComponent = () => {
  return (
    <nav className="py-16 px-20">
      <ul className="flex justify-end space-x-10 md:text-xl">
        <NavbarLink href="/">
          HOME
        </NavbarLink>
        <NavbarLink href="/activities">
          ACTIVITIES
        </NavbarLink>
        <NavbarLink href="/projects">
          PROJECTS
        </NavbarLink>
        <NavbarLink href="/papers">
          PAPERS
        </NavbarLink>
        <NavbarLink href="/members">
          MEMBERS
        </NavbarLink>
      </ul>
    </nav>
  )
}

export default Navbar;
