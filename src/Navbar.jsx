import { NavLink } from "react-router";
function Navbar(){
    return(
        <div className="flex gap-4 p-6 bg-gray-900 text-white justify-center">
        <NavLink to="/">Home</NavLink>
         <NavLink to="/about">About</NavLink>
         <NavLink to="/project">Project</NavLink>
         <NavLink to="/skill">Skill</NavLink>
         <NavLink to="/contact">Contact</NavLink>
        </div>
    )
}
export default Navbar;