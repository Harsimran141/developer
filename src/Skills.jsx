const SKILL_GROUPS = [
  {
    title: "Frontend",
    description: "Building fast, responsive user interfaces.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12"
      />
    ),
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "React Router",
      "React Hooks",
      "Context API",
      "Vite",
      "Responsive Design",
    ],
  },
  {
    title: "Mobile",
    description: "Cross-platform apps with React Native.",
    icon: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path strokeLinecap="round" d="M11 18h2" />
      </>
    ),
    skills: ["React Native", "Expo", "React Navigation"],
  },
  {
    title: "Backend",
    description: "Server-side logic, APIs, and authentication.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path strokeLinecap="round" d="M7 7h.01M7 17h.01" />
      </>
    ),
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Middleware",
      "CORS",
    ],
  },
  {
    title: "Databases",
    description: "Storing and querying application data.",
    icon: (
      <>
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"
        />
      </>
    ),
    skills: ["MongoDB", "Mongoose", "PostgreSQL", "SQL"],
  },
  {
    title: "Tools & Workflow",
    description: "Everyday tools for building, testing, and shipping.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6 2.4-2.4Z"
      />
    ),
    skills: [
      "Git & GitHub",
      "Postman",
      "Vercel",
      "VS Code",
      "npm",
      "Chrome DevTools",
    ],
  },
];

const TOTAL_SKILLS = SKILL_GROUPS.reduce(
  (sum, group) => sum + group.skills.length,
  0
);

function SkillCard({ title, description, icon, skills }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-xl hover:shadow-sky-500/10 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 text-sky-300">
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            {icon}
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-gray-300">
              {skills.length}
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-400">{description}</p>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} skills`}>
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-lg border border-white/10 bg-gray-900/60 px-3 py-1.5 text-sm text-gray-300 transition-colors duration-200 hover:border-sky-400/50 hover:text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Skills() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <section
        aria-labelledby="skills-heading"
        className="mx-auto max-w-6xl px-6 py-16 sm:py-24"
      >
        <header className="max-w-2xl space-y-4">
          <h1
            id="skills-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            My Skills
          </h1>
          <p className="leading-relaxed text-gray-300">
            {TOTAL_SKILLS} technologies and tools across {SKILL_GROUPS.length}{" "}
            areas, from building interfaces to shipping full-stack applications.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.title}
              className={index === 0 ? "h-full md:col-span-2" : "h-full"}
            >
              <SkillCard {...group} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Skills;