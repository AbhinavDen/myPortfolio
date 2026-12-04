import { config } from "../../data/config";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FolderOpen } from "lucide-react";
import { publishedProjects } from "../../data/projects";
import type { Category } from "../../types";
import SectionLabel from "../ui/SectionLabel";
import Reveal from "../ui/Reveal";
import ProjectCard from "../projects/ProjectCard";

const filters: ("All" | Category)[] = [
  "All",
  "Full Stack",
  "Data Engineering",
  "Backend",
  "DevOps",
];

export default function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const reduced = useReducedMotion();
  const visible = publishedProjects.filter(
    (project) => filter === "All" || project.categories.includes(filter),
  );
  return (
    <section
      id="work"
      className="work-section section shell"
      aria-labelledby="work-title"
    >
      <Reveal>
        <SectionLabel number="01">Projects & Work</SectionLabel>
        <div className="section-heading">
          <h2 id="work-title">
            {config.work.title}{" "}
            <span className="serif-word">{config.work.titleAccent}</span>
          </h2>
          <p className="preserve-lines">{config.work.intro}</p>
        </div>
      </Reveal>
      <div className="work-filter-row">
        <div
          className="filter-list"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={filter === item ? "selected" : ""}
            >
              {item}
              {item === "All" && (
                <sup>
                  {publishedProjects.length.toString().padStart(2, "0")}
                </sup>
              )}
            </button>
          ))}
        </div>
        <span className="work-note" aria-live="polite">
          {visible.length.toString().padStart(2, "0")} projects
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          className="projects-grid"
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
        >
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {visible.length === 0 && (
            <div className="empty-projects">
              <FolderOpen size={36} strokeWidth={1} />
              <h3>More work is taking shape.</h3>
              <p>
                No published projects in {filter.toLowerCase()} yet.
                <br />
                Explore my experience below for my current data engineering
                work.
              </p>
              <button
                className="button button-outline"
                onClick={() => setFilter("All")}
              >
                View all projects
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
