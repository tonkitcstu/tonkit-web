import NavbarLink from "./NavbarLink"


const Navbar: React.FunctionComponent = () => {
  return (
    <ul className="">
      <div className="flex justify-end space-x-10 py-16 px-20">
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
      </div>
    </ul>
  )
}

export default Navbar;
