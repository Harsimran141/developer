function Contact() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6">Contact Me</h1>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 w-full max-w-md space-y-4">
        <div>
          <p className="text-gray-400 text-sm">Email</p>
          <a
            href="mailto:harsimran141@gmail.com"
            className="text-lg font-semibold hover:text-yellow-400 transition"
          >
            harsimran141@gmail.com
          </a>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Phone</p>
          <a
            href="tel:+19053584300"
            className="text-lg font-semibold hover:text-yellow-400 transition"
          >
            +1 905-358-4300
          </a>
        </div>

        <div>
          <p className="text-gray-400 text-sm">GitHub</p>
          <a
            href="https://github.com/aicodewebdev-del"
            target="_blank"
            rel="noreferrer"
            className="text-lg font-semibold hover:text-yellow-400 transition"
          >
            github.com/aicodewebdev-del
          </a>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Location</p>
          <p className="text-lg font-semibold">Brampton, Ontario, Canada</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;