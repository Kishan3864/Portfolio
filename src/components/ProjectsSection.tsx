"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { categoryLabels, projects, type Project, type ProjectCategory } from "@/lib/projects";
import styles from "@/app/portfolio.module.css";

const filters = ["all", "platform", "client", "product"] as const;

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const screenshot = `/work/screenshots/${project.slug}.webp`;
  const archived = project.status === "Archived";

  return (
    <article className={featured ? `${styles.project} ${styles.featuredProject}` : styles.project}
             style={{ "--project-accent": project.accent } as CSSProperties}>
      <Link className={styles.projectLink} href={`/projects/${project.slug}`}
            aria-label={`Read the ${project.name} case study`}>
        <div className={styles.artwork}>
          <div className={styles.screenshot}>
            <Image
              src={screenshot}
              alt=""
              fill
              sizes={featured
                ? "(max-width: 760px) 94vw, (max-width: 1280px) 62vw, 760px"
                : "(max-width: 760px) 94vw, (max-width: 1280px) 46vw, 590px"}
            />
          </div>
        </div>
        <div className={styles.cardBody}>
          <p className={styles.cardCategory}>
            {categoryLabels[project.category]}{archived && " · Archive"}
          </p>
          <h3>{project.name}</h3>
          <p className={styles.tagline}>{project.tagline}</p>
          {featured && <p className={styles.description}>{project.description}</p>}
          <span className={styles.projectArrow}><ArrowUpRight size={20} aria-hidden="true" /></span>
          {featured && <span className={styles.featureAction}>Read case study <ArrowUpRight size={15} aria-hidden="true" /></span>}
        </div>
      </Link>
    </article>
  );
}

export default function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const filtered = projects.filter((project) =>
    (category === "all" || project.category === category) &&
    [project.name, project.tagline, project.description, ...project.tags].join(" ").toLowerCase().includes(search)
  );
  const showFeatured = category === "all" && !search;

  return (
    <section id="projects" className={styles.work} aria-labelledby="work-title">
      <div className={styles.wrap}>
        <div className={styles.sectionIntro}>
          <h2 id="work-title">Selected work</h2>
          <p>Custom business software, storefronts and digital products.</p>
        </div>
        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
                {categoryLabels[filter]}
              </button>
            ))}
          </div>
          <label className={styles.search}>
            <Search size={17} aria-hidden="true" />
            <input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
        <p className={styles.resultCount} role="status">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
        {filtered.length === 0 && (
          <p className={styles.empty}>
            No projects match that search.{" "}
            <button type="button" onClick={() => { setCategory("all"); setQuery(""); }}>Clear filters</button>
          </p>
        )}
        <div className={styles.cards}>
          {filtered.map((project, index) => (
            <ProjectCard project={project} featured={showFeatured && index === 0} key={project.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
