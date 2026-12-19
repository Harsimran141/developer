import { Link } from "react-router";

function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-2xl text-center space-y-4">
        <h1 className="text-3xl font-bold text-yellow-400">About Me</h1>
       <p className="text-gray-300 leading-relaxed">
          Hi, I am Harsimranpal Singh, a passionate Full-Stack Developer based in
          Brampton, Ontario. I build responsive web applications using HTML,
          CSS, JavaScript, React, Next.js, Tailwind CSS, and Node.js. I enjoy
          learning new technologies, solving problems step by step, and turning
          ideas into clean, working projects.
        </p>
        <div className="pt-4">
          <Link to="/skill" className="px-5 py-2 bg-yellow-400 text-black font-semibold rounded-lg">
            View My Skills
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;