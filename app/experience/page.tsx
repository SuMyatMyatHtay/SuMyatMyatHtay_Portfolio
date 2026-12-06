import PageShell from "../../components/page-shell";
import { experiences } from "../../data/portfolio";

export const metadata = { title: "Experience" };

export default function ExperiencePage() {
  const groups = ["Professional experience", "Research", "Campus roles"];

  return (
    <PageShell>
      <header className="section-frame page-intro experience-intro">
        <h1 className="page-title">Experience</h1>
        <p className="page-lede">My work in software development, AI research, and student leadership.</p>
      </header>
      {groups.map((group) => (
        <section className="section-frame experience-group" key={group}>
          <div className="section-heading"><h2>{group}</h2></div>
          <div className="experience-list">
            {experiences.filter((item) => item.group === group).map((item) => (
              <article className="experience-card" key={`${item.organisation}-${item.role}`}>
                <div className="experience-main">
                  {(item.period || item.location) && (
                    <div className="experience-topline">
                      {item.period && <span>{item.period}</span>}
                      {item.location && <span>{item.location}</span>}
                    </div>
                  )}
                  <h3>{item.role}</h3>
                  <h4>{item.organisation}</h4>
                  <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  );
}
