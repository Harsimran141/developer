import { useMemo, useState } from "react";

const CATEGORIES = ["All", "API-powered", "Productivity", "Quiz", "Utility", "Portfolio"];

const PROJECTS = [
  {
    id: "weather-app",
    title: "Weather Forecast App",
    description: "Live weather updates and forecasts using a weather API.",
    category: "API-powered",
    tech: ["React", "Tailwind CSS", "API"],
  },
  {
    id: "az-test",
    title: "AZ Knowledge Test",
    description: "Practice quiz web app for Ontario commercial drivers.",
    category: "Quiz",
    tech: ["React", "Vite", "Tailwind CSS"],
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description: "Track daily income and expenses with clean state management.",
    category: "Productivity",
    tech: ["JavaScript", "React", "CSS"],
  },
  {
    id: "movie-search",
    title: "Movie Search App",
    description: "Search movies and view details using an external movie API.",
    category: "API-powered",
    tech: ["React", "Tailwind CSS", "OMDb API"],
  },
  {
    id: "todo-app",
    title: "To-Do List App",
    description: "Add, complete, and delete daily tasks with clean state management.",
    category: "Productivity",
    tech: ["JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "notes-app",
    title: "Notes Manager App",
    description: "Create, edit, and delete notes with instant search and filtering.",
    category: "Productivity",
    tech: ["JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "portfolio-site",
    title: "Personal Portfolio Website",
    description: "Multi-page developer portfolio built with React Router and responsive design.",
    category: "Portfolio",
    tech: ["React", "React Router", "Tailwind CSS"],
  },
  {
    id: "quiz-app",
    title: "Interactive Quiz App",
    description: "Practice quiz app with score tracking and instant answer feedback.",
    category: "Quiz",
    tech: ["React", "useState", "Tailwind CSS"],
  },
  {
    id: "recipe-finder",
    title: "Recipe Finder App",
    description: "Search recipes by ingredients and view cooking instructions.",
    category: "API-powered",
    tech: ["React", "Tailwind CSS", "REST API"],
  },
  {
    id: "calculator-app",
    title: "Modern Calculator App",
    description: "Responsive calculator supporting basic and percentage operations.",
    category: "Utility",
    tech: ["JavaScript", "React", "CSS"],
  },
  {
    id: "password-generator",
    title: "Password Generator",
    description: "Generate strong random passwords with length and character options.",
    category: "Utility",
    tech: ["React", "useState", "Tailwind CSS"],
  },
  {
    id: "currency-converter",
    title: "Currency Converter",
    description: "Convert between global currencies using live exchange rates.",
    category: "API-powered",
    tech: ["React", "useEffect", "Exchange Rate API"],
  },
  {
    id: "digital-clock",
    title: "Digital Clock & Timer",
    description: "Live digital clock with stopwatch and countdown timer features.",
    category: "Utility",
    tech: ["React", "useEffect", "Tailwind CSS"],
  },
  {
    id: "tip-calculator",
    title: "Tip Calculator App",
    description: "Calculate bill totals, tip percentages, and split amounts easily.",
    category: "Utility",
    tech: ["JavaScript", "React", "useState"],
  },
  {
    id: "bmi-calculator",
    title: "BMI Calculator",
    description: "Check Body Mass Index based on height and weight with clear categories.",
    category: "Utility",
    tech: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "news-app",
    title: "News Headlines App",
    description: "Browse latest news articles filtered by category and search.",
    category: "API-powered",
    tech: ["React", "REST API", "Tailwind CSS"],
  },
];

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

function ProjectCard({ project }) {
  const { title, description, category, tech } = project;

  return (
    <article className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-xl hover:shadow-sky-500/10">
      <span className="w-fit rounded-full bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-300">
        {category}
      </span>

      <h2 className="mt-4 text-lg font-semibold text-white transition-colors group-hover:text-sky-300">
        {title}
      </h2>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{description}</p>

      <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4" aria-label="Technologies used">
        {tech.map((item) => (
          <li
            key={item}
            className="rounded-md border border-white/10 bg-gray-900/60 px-2 py-1 text-xs text-gray-300"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Project() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return PROJECTS.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <section aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="max-w-2xl space-y-4">
          <h1 id="projects-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
            My projects
          </h1>
          <p className="leading-relaxed text-gray-300">
            A collection of {PROJECTS.length} projects built while learning and practising modern front-end
            development with React and Tailwind CSS.
          </p>
        </header>

        {/* Controls */}
        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((item) => {
              const active = item === category;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${focusRing} ${
                    active
                      ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/25"
                      : "border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or technology"
              className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-500" role="status" aria-live="polite">
          Showing {filtered.length} of {PROJECTS.length} projects
        </p>

        {/* Grid or empty state */}
        {filtered.length > 0 ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-white/15 px-6 py-16 text-center">
            <p className="font-medium text-white">No projects match your search</p>
            <p className="mt-1 text-sm text-gray-400">Try a different keyword or clear the filters.</p>
            <button
              type="button"
              onClick={resetFilters}
              className={`mt-5 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-gray-200 transition-colors hover:bg-white/10 hover:text-white cursor-pointer ${focusRing}`}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Project;