import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Database, Layers, MapPin, Server } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import ContactSection from "@/components/ContactSection";
import ProjectsSection from "@/components/ProjectsSection";
import { profile } from "@/lib/profile";
import { projectStats } from "@/lib/projects";
import portfolio from "./portfolio.module.css";
import styles from "./home.module.css";

const capabilities = [
  { title: "Business applications", detail: "ERPs, billing systems, operational dashboards and storefronts.", icon: Layers },
  { title: "APIs and data", detail: "ASP.NET Core APIs, integrations and SQL data models.", icon: Database },
  { title: "Hosting and delivery", detail: "CI/CD and deployments on Firebase and VPS hosting.", icon: Server },
];

export default function Home() {
  return (
    <div className={portfolio.site} id="home">
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <header className={styles.header}>
        <div className={`${portfolio.wrap} ${styles.headerInner}`}>
          <a className={styles.brand} href="#home" aria-label={profile.name}>
            <span aria-hidden="true">{profile.initials}</span>
            <strong>{profile.name}</strong>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
          </nav>
          <a className={styles.navContact} href="#contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={portfolio.wrap}>
            <div className={styles.heroGrid}>
              <div className={styles.heroContent}>
                <p className={styles.heroRole}>{profile.role}</p>
                <h1 id="hero-title">I build software<br /> that runs <em>businesses.</em></h1>
                <p className={styles.intro}>Custom ERPs, billing systems and storefronts built around the way your team works.</p>
                <div className={styles.actions}>
                  <a className={styles.heroPrimary} href="#projects">Explore my work <ArrowDown size={16} aria-hidden="true" /></a>
                  <a className={styles.heroSecondary} href="#contact">Discuss a project <ArrowUpRight size={17} aria-hidden="true" /></a>
                </div>
              </div>

              <figure className={styles.portrait}>
                <div className={styles.portraitImage}>
                  <Image src="/work/kishan-portrait.webp" alt={profile.name} fill preload sizes="(max-width: 760px) 85vw, (max-width: 1100px) 38vw, 408px" />
                </div>
                <figcaption>
                  <strong>{profile.name}</strong>
                  <span><MapPin size={13} aria-hidden="true" /> {profile.location}</span>
                </figcaption>
              </figure>
            </div>

            <dl className={styles.stats}>
              <div><dt>Projects in the portfolio</dt><dd>{projectStats.total}</dd></div>
              <div><dt>Development experience</dt><dd>{profile.experienceYears} years</dd></div>
              <div><dt>Cloud hosting</dt><dd>Firebase &amp; VPS</dd></div>
            </dl>
          </div>
        </section>

        <ProjectsSection />

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <div className={`${portfolio.wrap} ${styles.aboutGrid}`}>
            <div>
              <p className={portfolio.eyebrow}>About me</p>
              <h2 id="about-title">Built around<br /> your workflow.</h2>
              <p>I’m Kishan Patel, a .NET and full-stack developer based in India. I build tools for the people who handle the day-to-day work, from site supervisors and workshop managers to the teams running stock, invoices and customer orders.</p>
              <p>I start by mapping the workflow with the team. Then I design the screens and data model, build the application, and take it through deployment.</p>
              <a className={styles.aboutLink} href="https://brightonsolution.com/work/">More work at Brighton Solution <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <ul className={styles.capabilities} aria-label="Development capabilities">
              {capabilities.map(({ title, detail, icon: Icon }) => (
                <li key={title}>
                  <span className={styles.capabilityIcon}><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className={styles.footer}>
        <div className={portfolio.wrap}>
          <div className={styles.footerGrid}>
            <div className={styles.footerIdentity}>
              <a href="#home" className={styles.footerName}>{profile.name}</a>
              <p>{profile.role}</p>
              <a href={`mailto:${profile.email}`} className={styles.footerEmail}>{profile.email} <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
            <nav className={styles.footerLinks} aria-label="Footer navigation">
              <p>Portfolio</p>
              <a href="#projects">Selected work</a>
              <a href="#about">About me</a>
              <a href="#contact">Get in touch</a>
            </nav>
            <nav className={styles.footerLinks} aria-label="Professional profiles">
              <p>Elsewhere</p>
              <a href={profile.github}><GithubIcon size={16} /> GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={profile.linkedin}><LinkedinIcon size={16} /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href="https://brightonsolution.com/">Brighton Solution <ArrowUpRight size={13} aria-hidden="true" /></a>
            </nav>
          </div>
          <div className={styles.footerBottom}>
            <span>© {new Date().getUTCFullYear()} {profile.name}</span>
            <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
