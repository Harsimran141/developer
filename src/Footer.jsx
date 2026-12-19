import { Link } from "react-router";

const PROFILE = {
  name: "Harsimranpal Singh",
  role: "Full-Stack Developer",
  location: "Brampton, Ontario",
  github: "https://github.com/aicodewebdev-del",
  email: "harsimran141@gmail.com",
};

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/project", label: "Project" },
  { to: "/skill", label: "Skill" },
  { to: "/contact", label: "Contact" },
];

const iconClass = "h-5 w-5";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: PROFILE.github,
    external: true,
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: `mailto:${PROFILE.email}`,
    external: false,
    icon: (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </svg>
    ),
  },
];

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-gray-900 text-gray-400">
      <div className="h-0.5 w-full bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500" />

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <p className="bg-gradient-to-r from-white via-sky-200 to-indigo-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              {PROFILE.name}
            </p>
            <p className="text-sm font-medium text-sky-400">{PROFILE.role}</p>
            <p className="max-w-xs text-sm leading-relaxed">
              Building responsive web applications with React, Next.js, Tailwind CSS and Node.js.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="md:justify-self-center">
            <h2 className="text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className={`inline-block rounded text-sm transition-all duration-200 hover:translate-x-1 hover:text-white ${focusRing}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="md:justify-self-end">
            <h2 className="text-sm font-semibold text-white">Get in touch</h2>
            <a
              href={`mailto:${PROFILE.email}`}
              className={`mt-4 inline-block rounded text-sm transition-colors duration-200 hover:text-sky-400 ${focusRing}`}
            >
              {PROFILE.email}
            </a>
            <p className="mt-1 text-sm">{PROFILE.location}</p>

            <ul className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-white hover:shadow-lg hover:shadow-sky-500/20 ${focusRing}`}
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row">
          <p>
            &copy; {year} <span className="font-medium text-gray-200">{PROFILE.name}</span>. All rights
            reserved.
          </p>

          <div className="flex items-center gap-5">
            <p>Built with React &amp; Tailwind CSS</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`group inline-flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors duration-200 hover:text-white ${focusRing}`}
            >
              Back to top
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0-6 6m6-6 6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;