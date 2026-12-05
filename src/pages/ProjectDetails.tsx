import { Link, useParams } from "react-router-dom";
import { Globe, Plus } from "lucide-react";
import { Github } from "../components/ui/BrandIcons";
import { publishedProjects } from "../data/projects";
import type { Project, TechnicalSection } from "../types";
import ExternalLink from "../components/ui/ExternalLink";
import Reveal from "../components/ui/Reveal";
import Contact from "../components/sections/Contact";
import usePageMeta from "../hooks/usePageMeta";
import EnterpriseCaseStudy from "../components/projects/EnterpriseCaseStudy";
import NotFound from "./NotFound";

function TechnicalContent({
  title,
  sections,
}: {
  title: string;
  sections?: TechnicalSection[];
}) {
  if (!sections?.length) return null;
  return (
    <Reveal className="detail-content-section">
      <h2>{title}</h2>
      <div className="technical-content">
        {sections.map((section) => (
          <div key={section.title}>
            <h3>{section.title}</h3>
            <p>{section.body}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function ProjectContent({ project }: { project: Project }) {
  usePageMeta(`${project.title} — Abhinav`, project.description);
  const index = publishedProjects.findIndex(
    (item) => item.slug === project.slug,
  );
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  return (
    <>
      <article className="project-detail shell">
        <Link to="/#work" className="text-link back-link">
          All projects
        </Link>
        <div className="detail-title-row">
          <div>
            <p className="eyebrow">
              Selected work / {project.id} / {project.categories[0]}
            </p>
            <h1>
              {project.title}
              <span aria-hidden="true">.</span>
            </h1>
          </div>
          <span className="detail-project-number" aria-hidden="true">
            /{project.id}
          </span>
        </div>
        <p className="detail-subtitle">{project.subtitle}</p>
        <div className="detail-meta">
          <ul className="tags">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="detail-external">
            {project.githubUrl && (
              <ExternalLink
                className="button button-outline"
                href={project.githubUrl}
              >
                <Github size={17} /> Source code
              </ExternalLink>
            )}
            {project.liveUrl && (
              <ExternalLink
                className="button button-primary"
                href={project.liveUrl}
              >
                <Globe size={17} /> Live demo
              </ExternalLink>
            )}
          </div>
        </div>
        <img
          className="detail-cover"
          src={project.thumbnail}
          alt={project.imageAlt}
          width="1600"
          height="790"
          fetchPriority="high"
        />
        {project.overview && (
          <Reveal className="detail-overview">
            <span className="eyebrow">The overview</span>
            <div>
              <h2>{project.subtitle}</h2>
              <p>{project.overview}</p>
              {project.attribution && (
                <p className="project-attribution">{project.attribution}</p>
              )}
            </div>
          </Reveal>
        )}
        {!!project.features?.length && (
          <Reveal className="detail-content-section">
            <h2>What it does</h2>
            <ul className="detail-features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <Plus size={17} />
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
        <TechnicalContent
          title="System architecture"
          sections={project.architecture}
        />
        {project.architectureDiagrams?.map((diagram) => (
          <img
            className="detail-gallery-image"
            key={diagram.src}
            src={diagram.src}
            alt={diagram.alt}
            loading="lazy"
          />
        ))}
        <TechnicalContent
          title="Technical implementation"
          sections={project.implementation}
        />
        <TechnicalContent
          title="Engineering decisions"
          sections={project.decisions}
        />
        <TechnicalContent
          title="Challenges & solutions"
          sections={project.challenges}
        />
        {project.gallery?.map((photo) => (
          <figure key={photo.src}>
            <img
              className="detail-gallery-image"
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
            />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
        <Link className="next-project" to={`/projects/${next.slug}`}>
          <div>
            <span className="eyebrow">Next project</span>
            <h2>{next.title}</h2>
          </div>
          <Plus size={40} strokeWidth={1} />
        </Link>
      </article>
      <Contact />
    </>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = publishedProjects.find((item) => item.slug === slug);
  return project ? project.caseStudy === "enterprise" ? <EnterpriseCaseStudy project={project} /> : <ProjectContent project={project} /> : <NotFound />;
}
