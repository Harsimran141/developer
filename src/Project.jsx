function Project() {
  const projects = [
    {
      id: "weather-app",
      title: "Weather Forecast App",
      description: "Live weather updates and forecasts using a weather API.",
      tech: "React, Tailwind CSS, API",
    },
    {
      id: "az-test",
      title: "AZ Knowledge Test",
      description: "Practice quiz web app for Ontario commercial drivers.",
      tech: "React, Vite, Tailwind CSS",
    },
    {
      id: "expense-tracker",
      title: "Expense Tracker",
      description: "Track daily income and expenses with clean state management.",
      tech: "JavaScript, React, CSS",
    },
    {
      id: "movie-search",
      title: "Movie Search App",
      description: "Search movies and view details using an external movie API.",
      tech: "React, Tailwind CSS, OMDb API",
    },
    {
      id: "todo-app",
      title: "To-Do List App",
      description: "Add, complete, and delete daily tasks with clean state management.",
      tech: "JavaScript, React, Tailwind CSS",
    },
    {
      id: "notes-app",
      title: "Notes Manager App",
      description: "Create, edit, and delete notes with instant search and filtering.",
      tech: "JavaScript, React, Tailwind CSS",
    },
    {
      id: "portfolio-site",
      title: "Personal Portfolio Website",
      description: "Multi-page developer portfolio built with React Router and responsive design.",
      tech: "React, React Router, Tailwind CSS",
    },
    {
      id: "quiz-app",
      title: "Interactive Quiz App",
      description: "Practice quiz app with score tracking and instant answer feedback.",
      tech: "React, useState, Tailwind CSS",
    },
    {
      id: "recipe-finder",
      title: "Recipe Finder App",
      description: "Search recipes by ingredients and view cooking instructions.",
      tech: "React, Tailwind CSS, REST API",
    },
    {
      id: "calculator-app",
      title: "Modern Calculator App",
      description: "Responsive calculator supporting basic and percentage operations.",
      tech: "JavaScript, React, CSS",
    },
    {
      id: "password-generator",
      title: "Password Generator",
      description: "Generate strong random passwords with length and character options.",
      tech: "React, useState, Tailwind CSS",
    },
    {
      id: "currency-converter",
      title: "Currency Converter",
      description: "Convert between global currencies using live exchange rates.",
      tech: "React, useEffect, Exchange Rate API",
    },
    {
      id: "digital-clock",
      title: "Digital Clock & Timer",
      description: "Live digital clock with stopwatch and countdown timer features.",
      tech: "React, useEffect, Tailwind CSS",
    },
    {
      id: "tip-calculator",
      title: "Tip Calculator App",
      description: "Calculate bill totals, tip percentages, and split amounts easily.",
      tech: "JavaScript, React, useState",
    },
    {
      id: "bmi-calculator",
      title: "BMI Calculator",
      description: "Check Body Mass Index based on height and weight with clear categories.",
      tech: "React, Tailwind CSS, JavaScript",
    },
    {
      id: "news-app",
      title: "News Headlines App",
      description: "Browse latest news articles filtered by category and search.",
      tech: "React, REST API, Tailwind CSS",
    },
  ];

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-yellow-400 mb-8">My Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-800 border border-gray-700 rounded-lg p-5 hover:border-yellow-400 transition"
          >
            <h2 className="text-xl font-bold mb-2">{project.title}</h2>
            <p className="text-gray-300 text-sm mb-3">{project.description}</p>
            <p className="text-yellow-400 text-xs font-semibold">{project.tech}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;