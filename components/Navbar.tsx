import NavbarLink from "./NavbarLink"


const Navbar: React.FunctionComponent = () => {
  return (
    <nav className="py-16 px-20">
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
