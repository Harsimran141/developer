function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Me</h1>
      <p className="text-gray-600 mb-8">
        Feel free to reach out for collaborations, projects, or opportunities.
      </p>

      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 space-y-5">
        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase">Email</p>
          <a
            href="mailto:harsimran141@gmail.com"
            className="text-lg text-blue-600 hover:underline"
          >
            harsimran141@gmail.com
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase">Phone</p>
          <a
            href="tel:+19053584300"
            className="text-lg text-blue-600 hover:underline"
          >
            +1 (905) 358-4300
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase">
            GitHub
          </p>
          <a
            href="https://github.com/aicodewebdev-del"
            target="_blank"
            rel="noreferrer"
            className="text-lg text-blue-600 hover:underline"
          >
            github.com/aicodewebdev-del
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-500 uppercase">
            Location
          </p>
          <p className="text-lg text-gray-900">Brampton, Ontario, Canada</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;