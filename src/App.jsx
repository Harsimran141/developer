import { Routes, Route, NavLink } from "react-router";
import Home from "./Home";
import Project from "./Projects";
import Contact from "./Contact";
import Projectdata from "./Projectdata";

function App() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-gray-600 hover:text-gray-900 transition pb-1";

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Port Folio</h1>
          <div className="flex gap-6">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/project" className={navLinkClass}>
              Project
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/project/:projectId" element={<Projectdata />} />
      </Routes>
    </>
  );
}

export default App;