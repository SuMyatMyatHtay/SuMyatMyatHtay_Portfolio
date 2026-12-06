import { ArrowDown, ArrowRight, Github, Heart, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PageShell from "../components/page-shell";
import ProjectArtwork from "../components/project-artwork";
import StoryTree from "../components/story-tree";
import { education, experiences, projects, skillGroups, socials, storyItems } from "../data/portfolio";

const featured = projects.filter((project) => project.featured);
const backgroundRoles = experiences.filter((item) => item.organisation === "Claude Singapore Community" || item.role === "Honorary Finance Secretary");
const imageSizes = "(max-width: 620px) calc(100vw - 60px), 320px";

export default function HomePage() {
  return (
    <PageShell>
      <section className="section-frame portfolio-intro">
        <div>
          <p className="portfolio-note">Hi, I’m</p>
          <h1>Su Myat Myat Htay</h1>
          <p className="portfolio-note portfolio-alias">People know me as Sera <Heart size={15} aria-hidden="true" /></p>
          <p className="portfolio-role">Software Engineering student at SMU</p>
          <p className="portfolio-bio">I’m studying Software Engineering with a second major in AI. I like building things that make everyday work easier, from a family care app to tools that help people make sense of messy data.</p>
          <div className="portfolio-intro-actions">
            <a className="portfolio-button" href="#featured-projects">See my projects <ArrowDown size={16} /></a>
            <a className="portfolio-contact-link" href={socials[0].href}><Mail size={16} /> Email me</a>
            <a className="portfolio-icon-link" href="https://github.com/SuMyatMyatHtay" aria-label="GitHub"><Github size={19} /></a>
            <a className="portfolio-icon-link" href={socials[1].href} aria-label="LinkedIn"><Linkedin size={19} /></a>
          </div>
        </div>
        <figure className="portfolio-portrait">
          <Image className="portfolio-portrait-dark" src="/profile-dark.jpg" alt="Sera" width={420} height={460} sizes="(max-width: 620px) 230px, 310px" />
          <Image className="portfolio-portrait-light" src="/profile-light.jpg" alt="Sera" width={420} height={460} sizes="(max-width: 620px) 230px, 310px" />
        </figure>
      </section>

      <section className="section-frame portfolio-section" id="featured-projects">
        <header className="portfolio-section-heading">
          <h2>Featured projects</h2>
          <Link href="/projects" className="portfolio-link">All projects <ArrowRight size={16} /></Link>
        </header>
        <div className="work-preview-grid">
          {featured.map((project) => (
            <article key={project.title} className="work-preview">
              <div className="work-preview-visual">
                {project.visual === "care" ? (
                  <Image src="/projects/carecircle-family.webp" alt="" fill sizes={imageSizes} />
                ) : project.image ? (
                  <Image src={project.image} alt={`${project.title} workflow diagram`} fill sizes={imageSizes} className="work-preview-workflow" />
                ) : (
                  <ProjectArtwork project={project} />
                )}
              </div>
              <div className="work-preview-copy">
                <p className="portfolio-meta">{project.award ?? project.category}</p>
                <h3>{project.title}</h3>
                <p className="work-preview-summary">{project.previewSummary ?? project.summary}</p>
                <Link href={`/projects#${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="project-link" aria-label={`View ${project.title} project`}>
                  View project <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-frame portfolio-section">
        <header className="portfolio-section-heading"><h2>Education &amp; experience</h2></header>
        <div className="portfolio-background">
          <div>
            <h3>Education</h3>
            {education.map((item) => (
              <div key={item.school} className="portfolio-background-row">
                <p className="portfolio-meta">{item.period}</p>
                <p><strong>{item.school}</strong><br />{item.programme}</p>
              </div>
            ))}
            <Link href="/education" className="portfolio-link">More about my studies <ArrowRight size={15} /></Link>
          </div>
          <div>
            <h3>Work &amp; leadership</h3>
            {backgroundRoles.map((item) => (
              <div key={item.role} className="portfolio-background-row">
                <p className="portfolio-meta">{item.period}</p>
                <p><strong>{item.role}</strong><br />{item.organisation}</p>
              </div>
            ))}
            <Link href="/experience" className="portfolio-link">See my experience <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section-frame portfolio-section">
        <header className="portfolio-section-heading"><h2>Tools I use</h2></header>
        <div className="portfolio-skills">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section-frame portfolio-section portfolio-stories" id="my-story">
        <header className="portfolio-section-heading"><h2>A little more about me</h2></header>
        <p className="portfolio-story-hint">Pick a branch and open a hanging memory to see the story behind it.</p>
        <StoryTree items={storyItems} />
      </section>
    </PageShell>
  );
}
