function Skill() {
  const skills = [
    // Frontend
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",

    "React Native",
    "Expo",
    "React Navigation",

    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",

    "MongoDB",
    "PostgreSQL",
    "SQL / Databases",

    "Git & GitHub",
    "Postman",
    "Vercel",
    "VS Code",
    "CORS",
  ];

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-yellow-400 mb-8">My Skills</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-800 border border-gray-700 rounded-lg p-4 text-center font-semibold hover:border-yellow-400 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;
