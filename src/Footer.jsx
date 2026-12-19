function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 text-center p-6">
      <p className="text-sm">
        © 2026 <span className="text-yellow-400 font-semibold">Harsimranpal Singh</span>. Built with React & Tailwind CSS.
      </p>
      <div className="flex justify-center gap-6 mt-3 text-sm">
        <a
          href="https://github.com/aicodewebdev-del"
          target="_blank"
          rel="noreferrer"
          className="hover:text-yellow-400 transition"
        >
          GitHub
        </a>
        <a
          href="mailto:harsimran141@gmail.com"
          className="hover:text-yellow-400 transition"
        >
          Email
        </a>
      </div>
    </footer>
  );
}

export default Footer;