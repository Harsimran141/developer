import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
      alert("Please fill in all fields.");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6">Contact Me</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {/* ਖੱਬੇ ਪਾਸੇ: Contact Details */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-4">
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

        {/* ਸੱਜੇ ਪਾਸੇ: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-xl font-bold text-yellow-400">Send a Message</h2>

          {submitted === true && (
            <p className="bg-green-900 text-green-200 p-3 rounded text-sm">
              Thank you! Your message has been sent.
            </p>
          )}

          <div>
            <label className="block text-sm text-gray-300 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 text-white focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 text-white focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Message</label>
            <textarea
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 text-white focus:border-yellow-400 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;