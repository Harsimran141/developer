import { Routes, Route, NavLink } from "react-router";
import Home from "./Home";
import Project from "./Projects";
import Contact from "./Contact";
import Projectdata from "./Projectdata";
function App() {
  return (
    <>
      <h1>Port Folio</h1>
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <NavLink
          to="/"
          style={({ isActive }) => {
            if (isActive) {
              return { color: "red", fontWeight: "bold" };
            } else {
              return { color: "black" };
            }
          }}
        >
          Home
        </NavLink>
        <NavLink
          to="/project"
          style={({ isActive }) => {
            if (isActive) {
              return { color: "red", fontWeight: "bold" };
            } else {
              return { color: "black" };
            }
          }}
        >
          Project
        </NavLink>
        <NavLink
          to="/contact"
          style={({ isActive }) => {
            if (isActive) {
              return { color: "red", fontWeight: "bold" };
            } else {
              return { color: "black" };
            }
          }}
        >
          Contact
        </NavLink>
        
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
