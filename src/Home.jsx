import React from "react";
import { Link } from "react-router";
import profileImg from "./assets/Image.jpg";

function Home() {
  return (
    <div className="flex flex-col md:flex-row-reverse justify-center items-center gap-10 md:gap-16 min-h-screen bg-gray-900 text-white px-6 py-12">
      
      {/* ਫੋਟੋ ਸੈਕਸ਼ਨ */}
      <div className="relative">
        <div className="absolute -inset-2 rounded-full bg-yellow-400/20 blur-xl animate-pulse"></div>
        <img
          src={profileImg}
          alt="Harsimran Singh"
          className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-yellow-400 shadow-2xl hover:scale-105 transition duration-500"
        />
      </div>

      {/* ਟੈਕਸਟ ਸੈਕਸ਼ਨ */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 max-w-xl">
        <span className="px-4 py-1 text-sm font-semibold text-yellow-400 border border-yellow-400/40 rounded-full bg-yellow-400/10 tracking-wider uppercase">
          My Portfolio
        </span>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Hi, I'm <span className="text-yellow-400">Harsimran Singh</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-300 font-medium">
          Full-Stack Web Developer
        </h2>

        <p className="text-gray-400 leading-relaxed">
          I build modern, responsive web applications using React, Next.js,
          Tailwind CSS, and Node.js. Turning ideas into clean and fast digital
          experiences.
        </p>

        {/* ਬਟਨ */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
          <Link
            to="/project"
            className="px-6 py-2.5 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 hover:scale-105 transition duration-300 shadow-lg shadow-yellow-400/20"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="px-6 py-2.5 border border-gray-400 rounded-lg hover:border-yellow-400 hover:text-yellow-400 hover:scale-105 transition duration-300"
          >
            Contact Me
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;