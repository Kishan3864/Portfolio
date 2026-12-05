import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import ContactSection from "@/components/ContactSection";
import ProjectsSection from "@/components/ProjectsSection";
import { profile } from "@/lib/profile";
import { projectStats } from "@/lib/projects";
import styles from "./portfolio.module.css";

export default function Home() {
  return (
    <div className={styles.site} id="home">
      <header className={styles.header}>
        <div className={styles.wrap}>
          <a className={styles.brand} href="#home"><span>{profile.initials}</span>{profile.name}</a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a className={styles.navContact} href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="hero-title">
          <div>
            <p className={styles.eyebrow}>{profile.name} <span /> Full-stack developer</p>
            <h1 id="hero-title">I build software<br /> that <em>runs businesses.</em></h1>
            <p className={styles.intro}>Custom ERPs, billing systems and storefronts for teams that need software built around the way they work.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#projects">Explore my work <ArrowDown size={17} /></a>
              <a className={styles.secondary} href="#contact">Discuss a project <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.portraitImage}>
              <Image src="/work/kishan-portrait.webp" alt="Kishan Patel" fill preload sizes="(max-width: 680px) 90vw, 360px" />
            </div>
            <figcaption><span>{profile.name}</span><span>{profile.location}</span></figcaption>
          </figure>
        </section>

        <div className={`${styles.wrap} ${styles.stats}`}>
          <div><strong>{projectStats.total}</strong><span>Projects in the portfolio</span></div>
          <div><strong>{profile.experienceYears} years</strong><span>Development experience</span></div>
          <div><strong>Firebase &amp; VPS</strong><span>Production deployment</span></div>
        </div>

        <ProjectsSection />

        <section id="about" className={styles.about}>
          <div className={`${styles.wrap} ${styles.aboutGrid}`}>
            <div>
              <p className={styles.eyebrow}>About me</p>
              <h2>From daily workflow<br /> to working software.</h2>
              <div className={styles.socials}>
                <a href={profile.github}><GithubIcon size={17} /> GitHub</a>
                <a href={profile.linkedin}><LinkedinIcon size={17} /> LinkedIn</a>
              </div>
            </div>
            <div>
              <p>I’m Kishan Patel, a .NET and full-stack developer based in India. I build business software for teams that need a practical way to manage work such as site reporting, invoices, workshop orders or product catalogs.</p>
              <p>I start by understanding how the team works today. From there I design the screens and data model, build the application, and take it through deployment. My background includes building APIs, working with SQL databases and setting up CI/CD. I work with C#, ASP.NET Core, React, Next.js and Firebase.</p>
              <a className={styles.textLink} href="https://brightonsolution.com/work/">See more work from Brighton Solution <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <a className={styles.brand} href="#home"><span>{profile.initials}</span>{profile.name}</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
