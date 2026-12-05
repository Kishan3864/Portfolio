import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/project-case-studies";
import { categoryLabels, projects } from "@/lib/projects";
import { profile } from "@/lib/profile";
import portfolio from "@/app/portfolio.module.css";
import styles from "./case-study.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const title = `${project.name} Case Study | ${profile.name}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `https://kishanportfolio.tech/projects/${project.slug}` },
    openGraph: { title, description: project.description, type: "article" },
    twitter: { card: "summary", title, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const study = caseStudies[project.slug];
  const archived = project.status === "Archived";
  const related = projects.filter(({ category, slug }) => category === project.category && slug !== project.slug).slice(0, 3);

  return (
    <div className={`${portfolio.site} ${styles.page}`}>
      <header className={styles.header}>
        <div className={portfolio.wrap}>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation preserves the cross-page fragment when leaving a case-study section anchor. */}
          <a href="/#projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</a>
          <Link href="/">{profile.name}</Link>
        </div>
      </header>
      <main>
        <section className={`${portfolio.wrap} ${styles.hero}`} aria-labelledby="case-title">
          <div>
            <p className={portfolio.eyebrow}>{categoryLabels[project.category]}{archived && " · Archive"}</p>
            <h1 id="case-title">{project.name}</h1>
            <p className={styles.tagline}>{project.tagline}</p>
            <p className={styles.context}>{study.context}</p>
            <ul className={styles.tags} aria-label="Project focus">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#workflow">Explore the workflow <ArrowDown size={16} aria-hidden="true" /></a>
              {!archived && (
                <a className={styles.secondaryAction} href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.access ? "Open sign-in page" : "Visit the website"} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <figure className={styles.figure}>
            <div className={styles.screenshot}>
              <Image
                src={`/work/screenshots/${project.slug}.webp`}
                alt={`Screenshot of ${project.name}`}
                fill
                preload
                sizes="(max-width: 850px) 94vw, (max-width: 1280px) 57vw, 670px"
              />
            </div>
            <figcaption>{archived ? "Archived project screenshot" : project.slug === "billing" ? "Public demo dashboard" : project.access ? "Application sign-in screen" : "Website screenshot"}</figcaption>
          </figure>
        </section>

        <div className={styles.body}>
          <div className={`${portfolio.wrap} ${styles.content}`}>
            <nav className={styles.contents} aria-label="On this page">
              <p>On this page</p>
              <a href="#workflow">Workflow</a>
              <a href="#example">Example scenario</a>
              <a href="#modules">Features &amp; modules</a>
              <a href="#approach">How I built it</a>
            </nav>

            <div className={styles.chapters}>
              <section id="workflow" className={styles.section} aria-labelledby="workflow-title">
                <div className={styles.sectionHeading}>
                  <h2 id="workflow-title">How it works</h2>
                </div>
                <ol className={styles.steps}>
                  {study.workflow.map(([title, detail], index) => (
                    <li key={title}>
                      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      <div><h3>{title}</h3><p>{detail}</p></div>
                    </li>
                  ))}
                </ol>
                <aside id="example" className={styles.example} aria-labelledby="example-title">
                  <h3 id="example-title">Example scenario</h3>
                  <p>{study.example}</p>
                </aside>
              </section>

              <section id="modules" className={styles.section} aria-labelledby="modules-title">
                <div className={styles.sectionHeading}>
                  <h2 id="modules-title">Features &amp; modules</h2>
                </div>
                <ul className={styles.modules}>
                  {study.modules.map(([name, detail]) => (
                    <li key={name}><h3>{name}</h3><p>{detail}</p></li>
                  ))}
                </ul>
              </section>

              <section id="approach" className={styles.approach} aria-labelledby="approach-title">
                <h2 id="approach-title">How I built it</h2>
                <p>{study.approach}</p>
              </section>
            </div>
          </div>
        </div>

        <section className={`${portfolio.wrap} ${styles.related}`} aria-labelledby="related-title">
          <h2 id="related-title">Related projects</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/projects/${item.slug}`}>
                  <span><strong>{item.name}</strong><small>{item.tagline}</small></span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation preserves the cross-page fragment when leaving a case-study section anchor. */}
          <a href="/#contact" className={portfolio.secondary}>Discuss a similar project <ArrowUpRight size={17} aria-hidden="true" /></a>
        </section>
      </main>
    </div>
  );
}
