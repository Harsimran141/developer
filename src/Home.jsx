import React from "react";
import { Link } from "react-router";
import profileImg from "./assets/Image.jpg";

/* -------------------------------------------------------------------------- */
/*  Content (edit text here, not inside the JSX)                              */
/* -------------------------------------------------------------------------- */

const PROFILE = {
  name: "Harsimran Singh",
  role: "Full-Stack Web Developer",
  badge: "My Portfolio",
  bio: "I build modern, responsive web applications using React, Next.js, Tailwind CSS, and Node.js, turning ideas into clean and fast digital experiences.",
};

const ACTIONS = [
  { label: "View Projects", to: "/project", variant: "primary" },
  { label: "Contact Me", to: "/contact", variant: "secondary" },
];

/* -------------------------------------------------------------------------- */
/*  Styles (kept in one place so they are easy to change and reuse)           */
/* -------------------------------------------------------------------------- */

const BUTTON_BASE =
  "inline-flex items-center justify-center rounded-lg px-6 py-2.5 font-semibold " +
  "transition duration-300 motion-safe:hover:scale-105 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

const BUTTON_VARIANTS = {
  primary:
    "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20 hover:bg-yellow-300",
  secondary:
    "border border-gray-400 text-white hover:border-yellow-400 hover:text-yellow-400",
};

/* -------------------------------------------------------------------------- */
/*  Small reusable components                                                 */
/* -------------------------------------------------------------------------- */

function ProfilePhoto({ src, name }) {
  return (
    <div className="relative shrink-0">
      {/* Decorative glow: hidden from screen readers, animation respects reduced-motion */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-full bg-yellow-400/20 blur-xl motion-safe:animate-pulse"
      />
      <img
        src={src}
        alt={`Portrait of ${name}`}
        width={288}
        height={288}
        loading="eager"
        decoding="async"
        className="relative h-56 w-56 rounded-full border-4 border-yellow-400 object-cover shadow-2xl transition duration-500 motion-safe:hover:scale-105 md:h-72 md:w-72"
      />
    </div>
  );
}

function ActionButton({ to, label, variant }) {
  return (
    <Link to={to} className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]}`}>
      {label}
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

function Home() {
  const { name, role, badge, bio } = PROFILE;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-gray-900 px-6 py-12 text-white md:flex-row-reverse md:gap-16">
      <ProfilePhoto src={profileImg} name={name} />

      <section
        aria-labelledby="home-heading"
        className="flex max-w-xl flex-col items-center gap-4 text-center md:items-start md:text-left"
      >
        <span className="rounded-full border border-yellow-400/40 bg-yellow-400/10 px-4 py-1 text-sm font-semibold uppercase tracking-wider text-yellow-400">
          {badge}
        </span>

        <h1
          id="home-heading"
          className="text-4xl font-bold leading-tight md:text-5xl"
        >
          Hi, I&apos;m <span className="text-yellow-400">{name}</span>
        </h1>

        <p className="text-xl font-medium text-gray-300 md:text-2xl">{role}</p>

        <p className="leading-relaxed text-gray-400">{bio}</p>

        <nav
          aria-label="Primary actions"
          className="mt-2 flex flex-wrap justify-center gap-4 md:justify-start"
        >
          {ACTIONS.map((action) => (
            <ActionButton key={action.to} {...action} />
          ))}
        </nav>
      </section>
    </main>
  );
}

export default Home;