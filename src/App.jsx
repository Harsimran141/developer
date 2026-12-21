import { Routes ,Route } from "react-router";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Skills from "./Skills";
import Project from "./Project";
import Footer from "./Footer";
function App(){
  return(
<div>
  <Navbar/>
  <Routes>
    <Route path="/"element={<Home/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/contact" element={<Contact/>} />
     <Route path="/project" element={<Project/>}/>
     <Route path="/skills" element={<Skills/>}/>
    
    </Routes>
 <Footer/>
</div>
      
  )
}
export default App;