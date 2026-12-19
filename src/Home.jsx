import React from "react";
import { Link } from "react-router";
function Home(){
    return(
        <div className="flex flex-col justify-center items-center gap-4 min-h-screen bg-gray-900 text-white p-4">
  <h1 className="text-4xl font-bold">Harsimran Singh</h1>
  <p className="text-lg text-gray-300">Frontend and Backend Developer</p>
  <div className="flex gap-4 mt-2">
    <Link to="/project" className="px-5 py-2 bg-yellow-400 text-black font-semibold rounded-lg">
      View Project
    </Link>
    <Link to="/contact" className="px-5 py-2 border border-white rounded-lg">
      Contact Me
    </Link>
  </div>
</div>
    )
}
export default Home;