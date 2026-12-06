"use client";

import { useState } from "react";
import { ArrowUpRight, Award, ChevronDown, ChevronUp, Code2, Medal, Trophy } from "lucide-react";
import type { hackathons } from "../../data/portfolio";
import styles from "./education.module.css";

const initialCount = 6;
const icons: Record<string, typeof Award> = { Finalist: Award, Participant: Code2 };

export default function HackathonGrid({ items }: { items: typeof hackathons }) {
  const [expanded, setExpanded] = useState(false);
  const remaining = items.length - initialCount;

  return (
    <>
      <ul className={styles.awardGrid} id="hackathon-projects">
        {(expanded ? items : items.slice(0, initialCount)).map((item) => {
          const Icon = item.result.startsWith("1st") ? Trophy : icons[item.result] ?? Medal;

          return (
            <li key={item.href} className={styles.awardCard}>
              <span className={styles.awardIcon} aria-hidden="true"><Icon size={23} strokeWidth={1.6} /></span>
              <div className={styles.awardCopy}>
                <p className={styles.awardPlacement}>{item.result}</p>
                <h3>{item.event}</h3>
                <p className={styles.awardDescription}>{item.description}</p>
                <a href={item.href} className={`${styles.hackathonLink} portfolio-action`}>
                  {item.project} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      {remaining > 0 && (
        <button
          type="button"
          className={styles.hackathonToggle}
          aria-controls="hackathon-projects"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? "Show less" : `Show ${remaining} more`}
          {expanded ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
