import { useEffect, useState } from "react";
import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/project", label: "Project" },
  { to: "/skill", label: "Skill" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const desktopLink = ({ isActive }) =>
    `group relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300
     hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400
     ${
       isActive
         ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30"
         : "text-gray-400 hover:bg-white/10 hover:text-white hover:shadow-md hover:shadow-sky-500/10"
     }`;

  const mobileLink = ({ isActive }) =>
    `block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 hover:translate-x-1
     ${
       isActive
         ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-md shadow-sky-500/20"
         : "text-gray-400 hover:bg-white/10 hover:text-white"
     }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-gray-900/90 shadow-xl shadow-black/30 backdrop-blur-lg"
          : "border-transparent bg-gray-900/60 backdrop-blur"
      }`}
    >
      {/* Gradient accent line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500" />

      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        {/* Logo */}
        <NavLink to="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
          </span>
          <span className="bg-gradient-to-r from-white via-sky-200 to-indigo-300 bg-clip-text text-lg font-bold tracking-tight text-transparent transition-all duration-300 group-hover:tracking-wide">
            My Portfolio
          </span>
        </NavLink>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"} className={desktopLink}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Hamburger that morphs into an X */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
        >
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              open ? "scale-x-0 opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu: smooth height slide + staggered links */}
      <div
        className={`grid transition-all duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="overflow-hidden px-6">
          {links.map(({ to, label }, i) => (
            <li
              key={to}
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
              className={`transition-all duration-300 ${
                open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
            >
              <NavLink
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={mobileLink}
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li className="h-4" />
        </ul>
      </div>
    </header>
  );
}

export default Navbar;