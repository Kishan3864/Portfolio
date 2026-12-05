"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { flushSync } from "react-dom";
import { ArrowUpRight, Play, Search, X } from "lucide-react";
import { categoryLabels, projects, type ProjectCategory } from "@/lib/projects";
import styles from "@/app/portfolio.module.css";

const filters = ["all", "platform", "client", "product"] as const;

type Preview = {
  name: string;
  description: string;
  media: string;
  url?: string;
  access?: "sign-in";
};

const projectReel: Preview = {
  name: "Brighton Solution project reel",
  description: "A 48-second overview of eight projects, from construction reporting and GST billing to workshop tracking and online catalogs.",
  media: "brighton-project-reel",
};

export default function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState<Preview>();
  const dialog = useRef<HTMLDialogElement>(null);
  const search = query.trim().toLowerCase();
  const filtered = projects.filter((project) =>
    (category === "all" || project.category === category) &&
    [project.name, project.tagline, project.description, ...project.tags].join(" ").toLowerCase().includes(search)
  );

  function openPreview(project: Preview) {
    flushSync(() => setPreview(project));
    dialog.current?.showModal();
  }

  return (
    <section id="projects" className={styles.work} aria-labelledby="work-title">
      <div className={styles.wrap}>
        <div className={styles.sectionIntro}>
          <div>
            <p className={styles.eyebrow}>Project portfolio</p>
            <h2 id="work-title">Selected work</h2>
          </div>
          <button className={styles.reel} type="button" onClick={() => openPreview(projectReel)}>
            <Play size={16} fill="currentColor" /> Watch the 48-second reel
          </button>
        </div>
        <div className={styles.toolbar}>
          <div className={styles.filters} aria-label="Filter projects">
            {filters.map((filter) => (
              <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
                {categoryLabels[filter]}
              </button>
            ))}
          </div>
          <label className={styles.search}>
            <Search size={17} />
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
          {filtered.map((project) => {
            const { media } = project;
            return (
              <article className={styles.project} key={project.url}>
                {media ? (
                  <button type="button" className={styles.poster} onClick={() => openPreview({ ...project, media })} aria-label={`Watch ${project.name} preview`}>
                    <Image src={`/work/${media}.webp`} alt="" fill sizes="(max-width: 680px) 94vw, (max-width: 980px) 46vw, 380px" />
                    <span className={styles.play}><Play size={15} fill="currentColor" /> Preview</span>
                  </button>
                ) : (
                  <div className={styles.placeholder} style={{ backgroundColor: project.accent }} aria-hidden="true">
                    <project.icon size={54} />
                  </div>
                )}
                <div className={styles.cardBody}>
                  <p className={styles.cardCategory}>{categoryLabels[project.category]}</p>
                  <h3>{project.name}</h3>
                  <p className={styles.tagline}>{project.tagline}</p>
                  <p className={styles.description}>{project.description}</p>
                  <ul className={styles.tags} aria-label="Project features">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <a className={styles.textLink} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} in a new tab`}>
                    {project.access ? "Open sign-in page" : "Visit live site"} <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="preview-title" onClose={() => setPreview(undefined)} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        {preview && (
          <div className={styles.dialogPanel}>
            <div className={styles.dialogHeading}>
              <h3 id="preview-title">{preview.name}</h3>
              <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={23} /></button>
            </div>
            <video controls playsInline preload="metadata" poster={preview === projectReel ? "/work/site-erp.webp" : `/work/${preview.media}.webp`} aria-label={`${preview.name} screenshot preview`} aria-describedby="preview-description">
              <source src={`/work/${preview.media}.mp4`} type="video/mp4" />
              <a href={`/work/${preview.media}.mp4`}>Download the preview</a>
            </video>
            <p id="preview-description">{preview.description}</p>
            {preview.url && <a className={styles.textLink} href={preview.url} target="_blank" rel="noopener noreferrer">{preview.access ? "Open sign-in page" : "Visit live site"} <ArrowUpRight size={16} /></a>}
          </div>
        )}
      </dialog>
    </section>
  );
}
