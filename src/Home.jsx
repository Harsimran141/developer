import React from "react";
import { Link } from "react-router";
function Home(){
    return(
        <div>
          <h1>Harsimran singh</h1>
          <p>Frontend and Backend Developer</p>
          <Link to="/project">View Project</Link>
          <Link to="/contact">Contact Me</Link>
         
        </div>
    )
}
export default Home;