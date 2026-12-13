import { Routes, Route, Link } from "react-router";
import Home from "./Home";
import Project from "./Projects";
import Contact from "./Contact";
function App() {
  return (
    <>
      <h1>Port Folio</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/project">Project</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>

      <Route path="/" element={<Home/>}/>
      <Route path="/project" element={<Project/>}/>
      <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </>
  );
}

export default App;
