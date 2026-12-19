import { Link } from "react-router";

const PROFILE = {
  name: "Harsimranpal Singh",
  role: "Full-Stack Developer",
  location: "Brampton, Ontario",
  summary:
    "I build responsive web applications and turn ideas into clean, working products. I enjoy learning new technologies and solving problems one step at a time.",
};

const TECH_STACK = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
];

const STRENGTHS = [
  {
    title: "Responsive interfaces",
    text: "Layouts that work well on phones, tablets and desktops.",
  },
  {
    title: "Step-by-step problem solving",
    text: "Breaking big problems into small, testable pieces.",
  },
  {
    title: "Clean, maintainable code",
    text: "Readable components that are easy to extend and review.",
  },
];

const buttonBase =
  "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

function About() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-4xl px-6 py-16 sm:py-24"
      >
        {/* Intro */}
        <header className="space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            {PROFILE.location}
          </p>

          <h1
            id="about-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Hi, I&rsquo;m {PROFILE.name}
          </h1>

          <p className="text-lg font-medium text-sky-400">{PROFILE.role}</p>

          <p className="max-w-2xl leading-relaxed text-gray-300">
            {PROFILE.summary}
          </p>
        </header>

        {/* Tech stack */}
        <section aria-labelledby="stack-heading" className="mt-12">
          <h2 id="stack-heading" className="text-lg font-semibold text-white">
            Technologies I work with
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition-colors duration-200 hover:border-sky-400/50 hover:text-white"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Strengths */}
        <section aria-labelledby="strengths-heading" className="mt-12">
          <h2
            id="strengths-heading"
            className="text-lg font-semibold text-white"
          >
            How I work
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {STRENGTHS.map(({ title, text }) => (
              <li
                key={title}
                className="rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-lg hover:shadow-sky-500/10"
              >
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Calls to action */}
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            to="/skill"
            className={`${buttonBase} bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/25 hover:-translate-y-0.5 hover:shadow-sky-500/40`}
          >
            View my skills
          </Link>
          <Link
            to="/contact"
            className={`${buttonBase} border border-white/15 text-gray-200 hover:bg-white/10 hover:text-white`}
          >
            Contact me
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;