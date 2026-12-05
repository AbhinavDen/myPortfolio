import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Globe, Plus } from "lucide-react";
import { Github } from "../ui/BrandIcons";
import type { Project } from "../../types";
import ExternalLink from "../ui/ExternalLink";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`project-card ${project.featured ? "project-featured" : ""}`}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="project-image-link"
        aria-label={`View ${project.title} project details`}
      >
        <div className="project-image-toolbar">
          <span className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            {project.liveUrl || project.githubUrl
              ? new URL(project.liveUrl || project.githubUrl!).hostname
              : project.title}
          </span>
          <span className="preview-symbol" aria-hidden="true">
            ⌘
          </span>
        </div>
        <div className="project-image-inner">
          <img
            src={project.thumbnail}
            alt={project.imageAlt}
            width="1600"
            height={project.caseStudy ? 900 : project.slug === "shoply" ? 787 : 746}
            loading="lazy"
          />
        </div>
        <span className="project-image-overlay">
          View project <Plus size={20} />
        </span>
      </Link>
      <div className="project-info">
        <div className="project-heading">
          <div>
            <span className="eyebrow project-category">
              {project.caseStudy ? "Data Engineering / Enterprise Infrastructure" : project.categories[0]}
            </span>
            <h3>
              <Link to={`/projects/${project.slug}`}>{project.title}</Link>
              <span className="project-number">/{project.id}</span>
            </h3>
          </div>
          <Link
            to={`/projects/${project.slug}`}
            className="project-open"
            aria-label={`Read about ${project.title}`}
          >
            <Plus size={24} strokeWidth={1.5} />
          </Link>
        </div>
        {project.company && <p className="project-company">{project.company} · {project.year}</p>}
        <p>{project.description}</p>
        <ul className="tags" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.githubUrl && (
            <ExternalLink href={project.githubUrl}>
              <Github size={15} /> Source code
            </ExternalLink>
          )}
          {project.liveUrl && (
            <ExternalLink href={project.liveUrl}>
              <Globe size={15} /> Live demo
            </ExternalLink>
          )}
          <Link className="details-link" to={`/projects/${project.slug}`}>
            {project.caseStudy ? "View Case Study" : "Project details"} <Plus size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
