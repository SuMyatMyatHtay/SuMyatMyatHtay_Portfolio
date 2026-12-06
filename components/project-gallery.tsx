"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Play, Plus, Trophy } from "lucide-react";
import Image from "next/image";
import type { PortfolioProject } from "../data/portfolio";
import ProjectArtwork from "./project-artwork";
import styles from "./project-gallery.module.css";

const sectors = ["All projects", "Full-Stack & AI", "IoT & Connected Devices", "AR/VR & Games"] as const;
const projectSectors: Record<NonNullable<PortfolioProject["category"]>, (typeof sectors)[number]> = {
  IoT: "IoT & Connected Devices",
  "Web apps": "Full-Stack & AI",
  "AI systems": "Full-Stack & AI",
  Immersive: "AR/VR & Games",
};

function subscribeToViewport(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getPageSize() {
  if (window.matchMedia("(max-width: 700px)").matches) return 3;
  if (window.matchMedia("(max-width: 950px)").matches) return 6;
  return 9;
}

export default function ProjectGallery({ projects }: { projects: PortfolioProject[] }) {
  const [sector, setSector] = useState<(typeof sectors)[number]>("All projects");
  const [offset, setOffset] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const pageSize = useSyncExternalStore(subscribeToViewport, getPageSize, () => 9);
  const projectGroups = sectors.map((name) => ({
    name,
    items: name === "All projects" ? projects : projects.filter((project) => project.category && projectSectors[project.category] === name),
  }));
  const filteredProjects = projectGroups.find((group) => group.name === sector)?.items ?? projects;
  const pageCount = Math.ceil(filteredProjects.length / pageSize);
  const page = Math.min(Math.floor(offset / pageSize), Math.max(0, pageCount - 1));
  const start = page * pageSize;
  const visibleProjects = filteredProjects.slice(start, start + pageSize);

  function goToPage(nextPage: number) {
    setOffset(nextPage * pageSize);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }

  return (
    <section className={`section-frame ${styles.collection}`} aria-labelledby="collection-title">
      <header className={styles.heading}><h2 id="collection-title" ref={heading} tabIndex={-1}>More projects</h2></header>
      <div className={styles.filterBar}>
        <div className={styles.filters} role="group" aria-label="Filter projects by sector">
          {projectGroups.map(({ name, items }) => (
            <button key={name} type="button" aria-pressed={name === sector} onClick={() => { setSector(name); setOffset(0); }} className={name === sector ? styles.activeFilter : undefined}>
              {name} <span className={styles.filterCount} aria-label={`${items.length} projects`}>{items.length}</span>
            </button>
          ))}
        </div>
        <span className={styles.resultCount} role="status">
          {filteredProjects.length ? `${start + 1}–${start + visibleProjects.length} of ${filteredProjects.length} projects` : "No projects"}
        </span>
      </div>
      <div className={styles.grid}>
        {visibleProjects.map((project) => (
          <article className={styles.card} key={project.title} id={project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
            <div className={styles.artwork}>
              {project.image && project.visual !== "vr" ? (
                <Image
                  src={project.image}
                  alt={project.visual === "finance" ? `${project.title} workflow diagram` : `${project.title} screenshot`}
                  fill
                  sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 950px) 50vw, (max-width: 1200px) 33vw, 375px"
                  className={styles.screenshot}
                  data-project-visual={project.visual}
                />
              ) : (
                <ProjectArtwork project={project} />
              )}
              {project.award && <span className={styles.award}><Trophy size={12} />{project.award}</span>}
            </div>
            <div className={styles.cardBody}>
              <div className={styles.meta}><span>{project.category && projectSectors[project.category]}</span>{project.year && <span>{project.year}</span>}</div>
              <h3>{project.title}</h3>
              <p className={styles.description}>{project.summary}</p>
              <div className={styles.tags}>{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <details className={styles.details}><summary>What’s inside <Plus size={15} /></summary><ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></details>
              <div className={styles.cardLinks}>
                {project.githubUrl && <a className="portfolio-action" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}><Github size={15} /> View repository <ArrowUpRight size={14} /></a>}
                {project.projectUrl && <a className="portfolio-action" href={project.projectUrl} target="_blank" rel="noopener noreferrer">View submission <ArrowUpRight size={14} /></a>}
                {project.demoUrl && <a className="portfolio-action" href={project.demoUrl} target="_blank" rel="noopener noreferrer"><Play size={13} /> Watch demo</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {pageCount > 1 && (
        <nav className={styles.pagination} aria-label="Project pages">
          <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => goToPage(page - 1)}><ChevronLeft size={17} aria-hidden="true" /></button>
          {Array.from({ length: pageCount }, (_, index) => (
            <button key={index} type="button" aria-label={`Page ${index + 1}`} aria-current={index === page ? "page" : undefined} onClick={() => goToPage(index)}>{index + 1}</button>
          ))}
          <button type="button" aria-label="Next page" disabled={page === pageCount - 1} onClick={() => goToPage(page + 1)}><ChevronRight size={17} aria-hidden="true" /></button>
        </nav>
      )}
    </section>
  );
}
