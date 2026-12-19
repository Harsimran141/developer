import React from "react";
import { Link } from "react-router";
import profileImg from "./assets/Image.jpg";

function Home() {
  return (
    <div className="flex flex-col justify-center items-center gap-5 min-h-screen bg-gray-900 text-white p-6">
      {/* ਵੱਡੀ ਫੋਟੋ + smooth hover zoom + ਹਲਕੀ ਪੀਲੀ glow */}
      <div className="relative">
        <img
          src={profileImg}
          alt="Harsimran Singh"
          className="w-56 h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-yellow-400 shadow-xl shadow-yellow-400/20 hover:scale-105 transition duration-500"
        />
      </div>

      {/* ਨਾਮ 'ਤੇ ਹਲਕਾ fade/pulse ਦੀ ਬਜਾਏ ਸਾਫ਼ hover ਰੰਗ ਤੇ ਵੱਡਾ ਸਾਈਜ਼ */}
      <h1 className="text-4xl md:text-5xl font-bold tracking-wide hover:text-yellow-400 transition duration-300">
        Harsimran Singh
      </h1>

      <p className="text-lg md:text-xl text-gray-300 animate-pulse">
        Frontend and Backend Developer
      </p>

      {/* ਬਟਨਾਂ 'ਤੇ smooth scale ਤੇ hover ਰੰਗ */}
      <div className="flex gap-4 mt-2">
        <Link
          to="/project"
          className="px-6 py-2.5 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 hover:scale-105 transition duration-300 shadow-md"
        >
          View Project
        </Link>
        <Link
          to="/contact"
          className="px-6 py-2.5 border border-white rounded-lg hover:bg-white hover:text-black hover:scale-105 transition duration-300"
        >
          Contact Me
        </Link>
      </div>
    </div>
  );
}

export default Home;