import { motion } from "framer-motion";
import { ZooopLogo } from "./ZooopLogo";
import { SOCIAL_ICONS } from "./SocialIcons";
import { FOCUS_POINTS } from "../data/focusPoints";
import { ResumeEntry, ResumeGroup, RESUME } from "../data/workPlace";

// The anchor list is the source of truth in data/focusPoints.ts; Scene.tsx reads it too.
const POINT_ORDER = FOCUS_POINTS;

const EASE = [0.22, 1, 0.36, 1];
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === "zooop" ? (
      <a
        className="zooop-logo-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ZOOOP"
      >
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a
        className="about-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    );

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ""} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS];
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body wraps the copy while the dot stays outside as the timeline marker.
          It fits the content height without the larger layout padding on tl-entry.
          Keep it as a regular div: Framer variants pass through React context, so the leaf nodes
          remain direct stagger children of tl-entry and keep the same entrance animation. */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip" style={{ background: entry.logo.background, padding: entry.logo.padding }}>
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups &&
          entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  );
}

export default function Resume({ lang }: { lang: "en" }) {
  const data = RESUME[lang];
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  );
}
