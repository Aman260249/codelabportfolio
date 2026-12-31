import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import axios from "axios";

const backendUrl = "https://codelabportfolio.onrender.com";
const tabs = [
  { value: "ALL", label: "All" },
  { value: "WEB", label: "Web" },
  { value: "UI/UX", label: "UI/UX" },
];
const PER_PAGE = 5;

const Preview = ({ project }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25 }}
  >
    <div className="aspect-[16/10] overflow-hidden rounded-lg border border-(--color-border) bg-(--color-card)">
      {project.images?.[0] && (
        <img
          src={project.images[0]}
          alt={project.title}
          className="h-full w-full object-cover object-top"
        />
      )}
    </div>

    <p className="mt-4 text-sm text-(--color-text)">{project.tech}</p>

    {project.problem && (
      <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
        {project.problem}
      </p>
    )}

    {project.features?.length > 0 && (
      <ul className="mt-3 list-disc pl-4 text-sm text-(--color-muted)">
        {project.features.slice(0, 3).map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    )}

    <div className="mt-5 flex gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 rounded-md bg-(--color-accent) px-4 py-2 text-sm font-semibold text-(--color-on-accent)"
        >
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-(--color-border) px-4 py-2 text-sm text-(--color-text)"
        >
          View code
        </a>
      )}
    </div>
  </motion.div>
);

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [state, setState] = useState("loading"); // loading | ready | error
  const [activeTab, setActiveTab] = useState("ALL");
  const [selectedId, setSelectedId] = useState(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/projects`)
      .then((res) => {
        setProjects(Array.isArray(res.data) ? res.data : []);
        setState("ready");
      })
      .catch(() => setState("error"));
  }, []);

  const filtered = projects.filter(
    (p) => activeTab === "ALL" || p.category?.toUpperCase().trim() === activeTab
  );

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const start = page * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);
  const selected = visible.find((p) => p._id === selectedId) || visible[0];

  const changeTab = (tab) => {
    setActiveTab(tab);
    setPage(0);
  };

  const message =
    state === "loading"
      ? "Loading projects..."
      : state === "error"
      ? "Projects could not load. Please refresh the page."
      : !selected
      ? "No projects in this category yet."
      : null;

  return (
    <section id="projects" className="w-full bg-(--color-bg) px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-(--color-border) pb-4">
          <h2 className="font-(family-name:--font-heading) text-2xl font-bold text-(--color-text) md:text-4xl">
            Selected work
          </h2>

          <div className="flex gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => changeTab(tab.value)}
                aria-pressed={activeTab === tab.value}
                className={`text-sm ${
                  activeTab === tab.value
                    ? "text-(--color-text) underline underline-offset-8"
                    : "text-(--color-muted)"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {message ? (
          <p className="py-16 text-center text-(--color-muted)">{message}</p>
        ) : (
          <div className="mt-6 grid gap-10 lg:grid-cols-2">
            {/* Left: list + pagination */}
            <div>
              <ul>
                {visible.map((p) => {
                  const active = p._id === selected._id;
                  return (
                    <li key={p._id} className="border-b border-(--color-border)">
                      <button
                        onClick={() => setSelectedId(p._id)}
                        onMouseEnter={() => setSelectedId(p._id)}
                        className={`flex w-full items-center justify-between gap-4 py-5 text-left font-(family-name:--font-heading) text-xl font-bold transition-all md:text-2xl ${
                          active ? "pl-3 text-(--color-text)" : "text-(--color-subtle)"
                        }`}
                      >
                        {p.title}
                        {active && <ArrowUpRight size={20} className="shrink-0" />}
                      </button>

                      {active && (
                        <div className="pb-6 lg:hidden">
                          <Preview project={p} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {totalPages > 1 && (
                <div className="mt-5 flex items-center justify-between text-sm">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 0}
                    className="rounded-md border border-(--color-border) px-4 py-2 text-(--color-text) disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="text-(--color-muted)">
                    Page {page + 1} of {totalPages}
                  </span>

                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages - 1}
                    className="rounded-md border border-(--color-border) px-4 py-2 text-(--color-text) disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {/* Right: desktop preview */}
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <Preview key={selected._id} project={selected} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;