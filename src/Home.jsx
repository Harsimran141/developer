import { Link } from "react-router";

function Home() {
  const frontendTech = ["React", "Next.js", "JavaScript", "Tailwind CSS", "React Router"];
  const backendTech = ["Node.js", "Express.js", "REST APIs", "Git & GitHub"];

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          Available for Full Stack Projects
        </div>

        {/* Main Heading with Gradient */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Harsimran
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          <span className="font-semibold text-gray-900">Full Stack Developer</span>{" "}
          specializing in building fast, responsive interfaces and scalable APIs with{" "}
          <span className="font-semibold text-gray-800">React</span>,{" "}
          <span className="font-semibold text-gray-800">Node.js</span>,{" "}
          <span className="font-semibold text-gray-800">Express</span>, and{" "}
          <span className="font-semibold text-gray-800">Tailwind CSS</span>.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/project"
            className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl shadow-md shadow-blue-600/20 hover:bg-blue-700 hover:shadow-lg transition duration-200"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-800 font-semibold rounded-xl border border-gray-200 shadow-sm hover:border-gray-300 hover:bg-gray-50 transition duration-200"
          >
            Contact Me
          </Link>
        </div>

        {/* Full Stack Technologies */}
        <div className="mt-14 pt-8 border-t border-gray-200/80 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Frontend
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {frontendTech.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 bg-blue-50/70 border border-blue-100 rounded-lg text-sm font-medium text-blue-700 shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Backend & Tools
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {backendTech.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;