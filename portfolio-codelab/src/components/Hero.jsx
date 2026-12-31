import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import myPhoto from "../assets/my-photo.png";

const stack = [
  { area: "Frontend", tools: "React" },
  { area: "Backend", tools: "Node.js, Express" },
  { area: "Database", tools: "MongoDB" },
];

const Hero = () => {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="flex min-h-svh w-full flex-col justify-end bg-(--color-bg) px-5 pt-24 md:px-10"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-end gap-8 border-b border-(--color-border) md:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-6 md:self-center md:py-12"
          >
            <p className="flex items-center gap-2 text-sm text-(--color-muted)">
              <span className="h-2 w-2 rounded-full bg-(--color-profit)" />
              Open for work
            </p>

            <h1 className="mt-4 font-(family-name:--font-heading) text-4xl font-bold leading-[1.08] text-(--color-text) sm:text-5xl lg:text-6xl">
              I'm Aman. I build web apps from screen to database.
            </h1>

            <p className="mt-5 max-w-md leading-relaxed text-(--color-muted)">
              MERN stack developer working on dashboards, authentication and API integration.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={scrollToProjects}
                className="flex items-center gap-1 rounded-md bg-(--color-accent) px-5 py-3 text-sm font-semibold text-(--color-on-accent) transition-colors hover:bg-(--color-accent-hover)"
              >
                View projects <ArrowUpRight size={16} />
              </button>
              <a
                href="/Aman_Sharma_MERN_ATS_Resume_2.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-(--color-border) px-5 py-3 text-sm font-semibold text-(--color-text) transition-colors hover:border-(--color-muted)"
              >
                Open resume
              </a>
            </div>
          </motion.div>

          <img
            src={myPhoto}
            alt="Aman Sharma"
            className="max-h-[42svh] w-full select-none object-contain object-bottom md:max-h-[70svh]"
          />
        </div>

        <dl className="grid gap-4 py-6 sm:grid-cols-3">
          {stack.map((item) => (
            <div key={item.area}>
              <dt className="text-sm text-(--color-subtle)">{item.area}</dt>
              <dd className="mt-1 text-(--color-text)">{item.tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;