import NavbarLink from "./NavbarLink"


const Navbar: React.FunctionComponent = () => {
  return (
    <ul>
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
  )
}

export default Navbar;
