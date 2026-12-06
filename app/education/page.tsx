import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import PageShell from "../../components/page-shell";
import styles from "./education.module.css";
import { certificateGroups } from "./certificates";
import CertificatePreview from "./certificate-preview";
import HackathonGrid from "./hackathon-grid";
import { education, hackathons } from "../../data/portfolio";

export const metadata = { title: "Education" };
const awards = hackathons.filter((item) => item.result !== "Participant");
const participations = hackathons.filter((item) => item.result === "Participant");

export default function EducationPage() {
  return (
    <PageShell>
      <section className={`section-frame ${styles.section}`}>
        <h1 className={styles.title}>Education</h1>
        <div className={styles.timeline}>
          {education.map((item) => (
            <article className={styles.entry} key={item.school}>
              <header className={styles.header}>
                <div className={styles.schoolMark}>
                  <Image
                    src={item.logo}
                    alt={`${item.school} logo`}
                    width={60}
                    height={60}
                    className={styles.schoolLogo}
                  />
                </div>
                <h2>{item.school}</h2>
                <a className={`${styles.website} portfolio-action`} href={item.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.school} website`}><ArrowUpRight size={17} /></a>
              </header>
              <div className={styles.meta}><p>{item.location}</p><p>{item.period}</p></div>
              <div className={styles.details}>
                <div className={styles.detailsCopy}>
                  <h3>{item.programme}</h3>
                  <p className={styles.specialization}>{item.description}</p>
                  <h4>Activities &amp; Involvement</h4>
                  <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`section-frame ${styles.awards}`} aria-labelledby="awards">
        <h2 id="awards">Hackathons &amp; awards</h2>
        <HackathonGrid items={[...awards, ...participations]} />
      </section>

      <section className={`section-frame ${styles.certificates}`} aria-labelledby="certificates">
        <h2 id="certificates">Certificates</h2>
        {certificateGroups.map((group) => (
          <section className={styles.certificateGroup} key={group.title}>
            <h3>{group.title}</h3>
            <ul className={styles.certificateList}>
              {group.entries.map((entry) => (
                <li className={styles.certificate} key={`${entry.title}-${entry.year}`}>
                  {entry.image && (
                    <CertificatePreview image={entry.image} title={entry.title} year={entry.year} />
                  )}
                  <div>
                    <h4>{entry.title}</h4>
                    <p>{entry.issuer} Â· {entry.year}</p>
                    <p>{entry.recognition}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

    </PageShell>
  );
}
