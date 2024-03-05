import NavbarLink from "./NavbarLink"

const Navbar: React.FunctionComponent = () => {
  return (
    <nav className="sticky z-50 top-0 py-4 px-20 bg-white mb-32">
      <ul className="flex justify-end space-x-5 md:text-xl">
        <NavbarLink href="/">
          Home
        </NavbarLink>
        <NavbarLink href="/activities">
          Activities
        </NavbarLink>
        <NavbarLink href="/projects">
          Projects
        </NavbarLink>
        <NavbarLink href="/papers">
          Papers
        </NavbarLink>
        <NavbarLink href="/members">
          Members
        </NavbarLink>
      </ul>
    </nav>
  )
}

export default Navbar;
