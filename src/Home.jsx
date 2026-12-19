import React from "react";
import { Link } from "react-router";
function Home(){
    return(
        <div className="flex justify-center items-center p-4 bg-gray-900 text-white">
          <h1 className="text-xl font-bold"> Harsimran singh</h1>
          <p className="flex gap-6">Frontend and Backend Developer</p>
          <Link to="/project">View Project</Link>
          <Link to="/contact">Contact Me</Link>
         
        </div>
    )
}
export default Home;