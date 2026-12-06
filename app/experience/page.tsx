import PageShell from "../../components/page-shell";
import { experiences } from "../../data/portfolio";
import { ArrowDownRight, BriefcaseBusiness, Cloud, Code2, FlaskConical, Wallet } from "lucide-react";

export const metadata = { title: "Experience" };

const groups = [
  { id: "professional", title: "Professional experience" },
  { id: "research", title: "Research" },
  { id: "campus", title: "Campus roles" },
].map(({ id, title }) => {
  const organisations = new Map<string, typeof experiences>();

  for (const item of experiences.filter((experience) => experience.group === title)) {
    const roles = organisations.get(item.organisation) ?? [];
    roles.push(item);
    organisations.set(item.organisation, roles);
  }

  return { id, title, organisations: Array.from(organisations) };
});

const milestones = [
  { date: "2024", role: "Software Development Intern", Icon: Code2 },
  { date: "2025", role: "Software Developer & Data Analyst", Icon: BriefcaseBusiness },
  { date: "Jun 2026", role: "Early Research Opportunity Programme", Icon: FlaskConical },
  { date: "Sep 2026", role: "AI & Cloud Solutions Intern", Icon: Cloud },
  { date: "Now", role: "Honorary Finance Secretary", Icon: Wallet },
].flatMap(({ role, date, Icon }) => {
  const experience = experiences.find((item) => item.role === role);
  return experience ? [{ ...experience, date, Icon }] : [];
});

function roleId(role: string) {
  return role.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function ExperiencePage() {
  return (
    <PageShell>
      <header className="section-frame page-intro experience-intro">
        <h1 className="page-title">Experience</h1>
        <p className="page-lede">My work in software development, AI research, and student leadership.</p>
      </header>
      <section className="section-frame experience-overview" aria-labelledby="career-highlights">
        <h2 id="career-highlights">Career highlights</h2>
        <ol className="experience-milestones">
          {milestones.map(({ date, role, organisation, Icon }) => (
            <li className="experience-milestone" key={role}>
              <a href={`#${roleId(role)}`}>
                <span className="experience-milestone-date">{date}</span>
                <span className="experience-milestone-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.7} /></span>
                <span className="experience-milestone-role">{role} <ArrowDownRight size={13} aria-hidden="true" /></span>
                <span className="experience-milestone-org">{organisation}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
      {groups.map(({ id, title, organisations }) => (
        <section className="section-frame experience-group" key={id} data-experience-group={id} aria-labelledby={`experience-${id}`}>
          <div className="section-heading"><h2 id={`experience-${id}`}>{title}</h2></div>
          <div className="experience-list">
            {organisations.map(([organisation, roles]) => (
              <article className="experience-organisation" key={organisation}>
                <h3>{organisation}</h3>
                <ol className={roles.length > 1 ? "experience-roles experience-roles-connected" : "experience-roles"}>
                  {roles.map((item) => (
                    <li className="experience-role" key={item.role} id={roleId(item.role)}>
                      <h4>{item.role}</h4>
                      {(item.period || item.location) && (
                        <p className="experience-role-meta">{[item.period, item.location].filter(Boolean).join(" · ")}</p>
                      )}
                      <ul className="experience-role-bullets">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  );
}
