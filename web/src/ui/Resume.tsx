import { motion } from "framer-motion";
import { ZooopLogo } from "./ZooopLogo";
import { SOCIAL_ICONS } from "./SocialIcons";
import { FOCUS_POINTS } from "../data/focusPoints";

const SOCIAL_LINKS = [
  {
    id: "douyin",
    label: "Douyin",
    href: "https://www.douyin.com/user/MS4wLjABAAAAlmQDgHf0NlbsjrfWENm8LyrIikxSRRq7mzlzQSIStQJkV7Ju52B6A55zw5TUDU5d",
  },
  {
    id: "bilibili",
    label: "Bilibili",
    href: "https://space.bilibili.com/275344092?spm_id_from=333.937.0.0",
  },
  {
    id: "xiaohongshu",
    label: "Xiaohongshu",
    href: "https://www.xiaohongshu.com/user/profile/5ceba8c8000000000502fd69",
  },
];

// Résumé data. The English copy is the source of truth.
interface ResumeGroup {
  heading?: string;
  logo?: string;
  logoImg?: string;
  sub?: string;
  link?: string;
  items?: string[];
  links?: { id: string; label: string; href: string }[];
}
interface ResumeEntry {
  period: string;
  place: string;
  role?: string;
  logo?: { src: string; alt: string };
  points?: string[];
  groups?: ResumeGroup[];
}
const RESUME: Record<"en", { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: "Résumé",
    entries: [
      {
        period: "2012 – 2016",
        place: "Gujarat Technical University",
        role: "B.E. in Electronic & Communication",
      },
      {
        period: "2017 – 2020",
        place: "Logistic Infotech PVT LTD",
        role: "React Native Developer",
        logo: {
          src: `${import.meta.env.BASE_URL}images/logistic.png`,
          alt: "Logistic Infotech",
        },
        points: [
          "Led a project involving five stakeholders, ensuring effective collaboration, timely delivery, and alignment with project objectives.",
          "Designed, developed, tested, and debugged cross-platform mobile applications using React Native, TypeScript, and native iOS technologies, delivering reliable and maintainable solutions.",
          "Implemented advanced state management solutions using Redux Toolkit, Redux Thunk, and Redux Saga. Developed custom native modules and modernized application architectures to meet evolving business requirements.",
          "Managed application releases to the Apple App Store and Google Play Store, standardized applications across multiple brands, and optimized performance to ensure consistent user experiences.",
          "Contributed to the architecture and development of large-scale fintech, lifestyle, and social media applications, improving scalability, maintainability, and overall application quality.",
          "Leveraged TypeScript, automated UI testing, and performance optimization techniques to improve user experience ratings by 55% and application performance scores by 30%.",
        ],
      },
      {
        period: "2020 – 2022",
        place: "Tark Technology",
        role: "React Native Developer Cum Project Lead",
        logo: {
          src: `${import.meta.env.BASE_URL}images/tark.png`,
          alt: "Tark Technology",
        },
        points: [
          "Project Lead · team of 6",
          "Led cross-functional teams of up to 10 members, managing project planning, development, and delivery while ensuring alignment with client requirements and business objectives.",
          "Designed scalable React Native application architectures, implemented Nx monorepo solutions, and streamlined multi-application development to improve code reuse, maintainability, and resource efficiency.",
          "Enhanced application performance and reliability through automated testing using Jest, Mocha, and Appium, while improving code quality and reducing development time by up to 25%.",
          "Implemented CI/CD pipelines, Fastlane automation, and automated testing and build processes, reducing development time by 30% and streamlining release workflows.",
          "Migrated projects to TypeScript, modernized existing React Native applications, and stayed current with the latest framework updates to improve type safety, maintainability, and long-term scalability.",
          "Coordinated development workflows using Jira, Slack, GitHub, and Google Docs; mentored interns, explored cloud solutions such as Microsoft Azure, and collaborated on delivering high-quality mobile applications across utility, lifestyle, and social media domains.",
        ],
      },
      {
        period: "2022 – 2024",
        place: "Natty Hatty PVT LTD",
        role: "React Native Developer Cum Project Lead",
        logo: {
          src: `${import.meta.env.BASE_URL}images/nattyhatty.png`,
          alt: "Natty Hatty PVT LTD",
        },
        points: [
          "Developed and launched an innovative sports team management tool, streamlining scheduling, communication, and facility bookings, reduced administrative workload by 40% and increased team efficiency by 25%.",
          "Managing complex designs and creating reusable design elements reduces development time by 40%.",
        ],
      },
      {
        period: "2024 – Now",
        place: "Conexus Techlabs PVT LTD",
        role: "React Native Developer Cum Project Lead",
        logo: {
          src: `${import.meta.env.BASE_URL}images/conexus.png`,
          alt: "Conexus Tech Labs PVT LTD",
        },
        points: [
          "Gained hands-on experience working with Bluetooth and AI-configured devices.",
          "Efficiently managed the Bluetooth Manager, handling Bluetooth data through state management.",
          "Upgraded the project from an earlier version to the latest release, improving debugging efficiency by 50% and enabling faster identification and resolution of errors.",
        ],
      },
    ],
  },
};

// Résumé entries correspond in order to the focus anchors (camera stops) in the glb.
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
            <span className="tl-logo-chip">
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
