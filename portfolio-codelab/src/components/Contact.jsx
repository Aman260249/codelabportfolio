import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const backendUrl = "https://codelabportfolio.onrender.com";

const emptyForm = { firstName: "", lastName: "", email: "", phone: "", message: "" };

const fields = [
  { name: "firstName", label: "First name", type: "text", auto: "given-name" },
  { name: "lastName", label: "Last name", type: "text", auto: "family-name" },
  { name: "email", label: "Email", type: "email", auto: "email", wide: true },
];

const links = [
  { label: "GitHub", Icon: FaGithub, href: "https://github.com/Aman260249" },
  { label: "LinkedIn", Icon: FaLinkedin, href: "https://www.linkedin.com/in/aman-sharma-2b0183210" },
];

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState(null); // null | sending | success | error

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await axios.post(`${backendUrl}/api/contact`, formData, { timeout: 60000 });
      if (!res.data.success) throw new Error("Request failed");
      setStatus("success");
      setFormData(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  // message 4 second baad hata do
  useEffect(() => {
    if (status !== "success" && status !== "error") return;
    const timer = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <section id="contact" className="w-full bg-(--color-bg) px-4 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto grid max-w-4xl gap-8 rounded-xl border border-(--color-border) bg-(--color-card) p-5 sm:p-8 md:grid-cols-5"
      >
        <div className="flex flex-col md:col-span-2">
          <h2 className="font-(family-name:--font-heading) text-2xl font-bold text-(--color-text) md:text-3xl">
            Have an idea? Let's build it.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-(--color-muted)">
            Available for web development work and collaborations.
          </p>

          <div className="mt-6 flex gap-3">
            {links.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md border border-(--color-border) px-3 py-2 text-sm text-(--color-text) transition-colors hover:border-(--color-muted)"
              >
                <Icon /> {label}
              </a>
            ))}
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-(--color-muted) md:mt-auto">
            <span className="h-2 w-2 rounded-full bg-(--color-profit)" />
            Open for work
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 md:col-span-3">
          {fields.map((f) => (
            <label key={f.name} className={`text-sm text-(--color-muted) ${f.wide ? "sm:col-span-2" : ""}`}>
              {f.label}
              <input
                name={f.name}
                type={f.type}
                autoComplete={f.auto}
                value={formData[f.name]}
                onChange={handleChange}
                className="input mt-1"
                required
              />
            </label>
          ))}

          <label className="text-sm text-(--color-muted) sm:col-span-2">
            Message
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="input mt-1 resize-none"
              required
            />
          </label>

          <button
            disabled={status === "sending"}
            className="rounded-md bg-(--color-accent) py-3 text-sm font-semibold text-(--color-on-accent) transition-colors hover:bg-(--color-accent-hover) disabled:opacity-60 sm:col-span-2"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
        </form>
      </motion.div>

      <div role="status" className="pointer-events-none fixed inset-x-0 top-24 z-[150] flex justify-center px-4">
        <AnimatePresence>
          {(status === "success" || status === "error") && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`rounded-md border bg-(--color-card) px-4 py-2 text-sm ${
                status === "success"
                  ? "border-(--color-profit) text-(--color-profit)"
                  : "border-(--color-loss) text-(--color-loss)"
              }`}
            >
              {status === "success" ? "Message sent" : "Message not sent. Please try again."}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Contact;