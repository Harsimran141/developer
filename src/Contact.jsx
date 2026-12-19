import { useState } from "react";

const CONTACT_INFO = [
  {
    label: "Email",
    value: "harsimran141@gmail.com",
    href: "mailto:harsimran141@gmail.com",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </>
    ),
  },
  {
    label: "Phone",
    value: "+1 905-358-4300",
    href: "tel:+19053584300",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
      />
    ),
  },
  {
    label: "GitHub",
    value: "github.com/aicodewebdev-del",
    href: "https://github.com/aicodewebdev-del",
    external: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12"
      />
    ),
  },
  {
    label: "Location",
    value: "Brampton, Ontario, Canada",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
        />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
];

const INITIAL_VALUES = { name: "", email: "", message: "" };
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};

  if (!name.trim()) errors.name = "Please enter your name.";

  if (!email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Please enter a valid email address.";

  if (!message.trim()) errors.message = "Please write a message.";
  else if (message.trim().length < MIN_MESSAGE_LENGTH)
    errors.message = `Your message should be at least ${MIN_MESSAGE_LENGTH} characters.`;

  return errors;
}

/**
 * Replace the body of this function with a real request,
 * for example a fetch() to Formspree, EmailJS or your own API.
 * Until then it only simulates a short network delay.
 */
async function submitMessage(values) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return values;
}

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

const inputBase =
  "w-full rounded-lg border bg-gray-900/60 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:outline-none focus:ring-2";

function inputClass(hasError) {
  return `${inputBase} ${
    hasError
      ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/30"
      : "border-white/10 focus:border-sky-400/60 focus:ring-sky-400/30"
  }`;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-200">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactItem({ label, value, href, external, icon }) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300 transition-colors group-hover:bg-sky-400/20">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          {icon}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-gray-400">{label}</span>
        <span className="block break-words font-medium text-white">{value}</span>
      </span>
    </>
  );

  const base = "group flex items-center gap-4 rounded-xl p-3 -mx-3 transition-colors";

  return href ? (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} hover:bg-white/5 ${focusRing}`}
    >
      {content}
    </a>
  ) : (
    <div className={base}>{content}</div>
  )
}

function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const errors = validate(values);
  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status === "success") setStatus("idle");
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(errors).length > 0) return;

    setStatus("sending");
    try {
      await submitMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });
      setValues(INITIAL_VALUES);
      setTouched({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <section aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="max-w-2xl space-y-4">
          <h1 id="contact-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
            Get in touch
          </h1>
          <p className="leading-relaxed text-gray-300">
            Have a project in mind, a question or an opportunity to discuss? Send me a message and I&rsquo;ll
            get back to you.
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact details */}
          <aside
            aria-label="Contact details"
            className="h-fit rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 lg:col-span-2"
          >
            <h2 className="text-lg font-semibold text-white">Contact details</h2>
            <div className="mt-5 space-y-2">
              {CONTACT_INFO.map((item) => (
                <ContactItem key={item.label} {...item} />
              ))}
            </div>
          </aside>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 lg:col-span-3"
          >
            <h2 className="text-lg font-semibold text-white">Send a message</h2>

            {status === "success" && (
              <div
                role="status"
                className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200"
              >
                Thank you! Your message has been sent.
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="rounded-lg border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200"
              >
                Something went wrong while sending your message. Please try again or email me directly.
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={visibleError("name")}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your name"
                  aria-invalid={Boolean(visibleError("name"))}
                  aria-describedby={visibleError("name") ? "name-error" : undefined}
                  className={inputClass(visibleError("name"))}
                />
              </Field>

              <Field id="email" label="Email" error={visibleError("email")}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(visibleError("email"))}
                  aria-describedby={visibleError("email") ? "email-error" : undefined}
                  className={inputClass(visibleError("email"))}
                />
              </Field>
            </div>

            <Field id="message" label="Message" error={visibleError("message")}>
              <textarea
                id="message"
                name="message"
                rows={6}
                maxLength={MAX_MESSAGE_LENGTH}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Write your message..."
                aria-invalid={Boolean(visibleError("message"))}
                aria-describedby={visibleError("message") ? "message-error" : undefined}
                className={`${inputClass(visibleError("message"))} resize-y`}
              />
              <p className="mt-1.5 text-right text-xs text-gray-500">
                {values.message.length}/{MAX_MESSAGE_LENGTH}
              </p>
            </Field>

            <button
              type="submit"
              disabled={sending}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sky-500/40 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 ${focusRing}`}
            >
              {sending && (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z" />
                </svg>
              )}
              {sending ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;