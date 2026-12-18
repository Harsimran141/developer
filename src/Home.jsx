import { Link } from "react-router";

function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
        Hi, I'm Harsimran
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        Frontend & React Developer. I build responsive web applications using
        React, Tailwind CSS, and JavaScript.
      </p>
      <Link
        to="/project"
        className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
      >
        View Projects
      </Link>
    </div>
  );
}

export default Home;