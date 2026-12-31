import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { WorkSection } from "../data/works";

const technologyGroups = [
  {
    name: "Mobile",
    tools: ["React Native", "TypeScript", "Javascript", "iOS Native Module"],
  },
  {
    name: "Connectivity & APIs",
    tools: [
      "Bluetooth",
      "PayFort SDK",
      "Private Firmware",
      "React Query",
      "In-app purchases",
      "Firebase Analytics",
      "Firebase Realtime Database",
      "Pay-U Payment SDK",
    ],
  },
  { name: "Testing", tools: ["Jest", "Appium", "Playwright", "Detox"] },
  {
    name: "CI / CD",
    tools: ["Git", "CI/CD", "npm", "Fastlane", "Jenkins", "Bitrise"],
  },
  {
    name: "Release",
    tools: [
      "App Store",
      "Play Store",
      "Test Flight",
      "Google Play Console",
      "Web Build",
    ],
  },
  {
    name: "State & AI",
    tools: [
      "XState",
      "Zustand",
      "Redux Toolkit",
      "React Context",
      "RAG",
      "AI agents",
      "Redux Saga",
    ],
  },
  { name: "Observability", tools: ["Sentry", "Firebase Crashlytics"] },
];

function IOSStatusBar({
  background,
  foreground = "#101518",
}: {
  background: string;
  foreground?: string;
}) {
  return (
    <div
      className="case-dialog-ios-status"
      style={{ background, color: foreground }}
      aria-hidden="true"
    >
      <span>9:41</span>
      <svg viewBox="0 0 70 18" fill="currentColor">
        <rect x="0" y="12" width="3.5" height="5" rx="1.3" />
        <rect x="5" y="9" width="3.5" height="8" rx="1.3" />
        <rect x="10" y="5" width="3.5" height="12" rx="1.3" />
        <rect x="15" y="1" width="3.5" height="16" rx="1.3" />
        <path d="M24 5.6a15 15 0 0 1 21 0l-2.4 2.5a11.5 11.5 0 0 0-16.2 0z" />
        <path d="M28 9.7a9 9 0 0 1 13 0l-2.4 2.4a5.8 5.8 0 0 0-8.2 0z" />
        <path d="M32 13.5a3.5 3.5 0 0 1 5 0l-2.5 3z" />
        <rect
          x="49"
          y="3"
          width="18"
          height="12"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect x="51" y="5" width="14" height="8" rx="1.5" />
        <rect x="68" y="7" width="2" height="4" rx="1" />
      </svg>
    </div>
  );
}

export default function CaseStudyModal({
  section,
  onClose,
}: {
  section: WorkSection;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const study = section.caseStudy;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  if (!study) return null;

  const goTo = (id: string) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    contentRef.current
      ?.querySelector(`[data-section="${id}"]`)
      ?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
      });
  };
  const facts = [
    ["Company", study.company],
    ["Role", study.role],
    ["Team Size", study.team],
    ["Delivery", study.delivery],
    ...(study.platform ? [["Platform", study.platform]] : []),
    ...(study.award ? [["Award", study.award]] : []),
  ];
  const tools = study.technologies || [];
  const sectionNumber = (number: number) =>
    String(number + (study.projectCase ? 1 : 0)).padStart(2, "0");

  return createPortal(
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="case-dialog-inner" ref={contentRef}>
        <header className="case-dialog-nav">
          <span className="case-dialog-label">Project case study</span>
          <nav aria-label="Case study sections">
            {[
              "overview",
              ...(study.projectCase ? ["project-case"] : []),
              "contributions",
              "technology",
              "outcome",
            ].map((id) => (
              <button type="button" key={id} onClick={() => goTo(id)}>
                {id === "project-case" ? "Project case" : id}
              </button>
            ))}
          </nav>
          <button
            className="case-dialog-close"
            type="button"
            onClick={onClose}
            aria-label="Close case study"
          >
            ✕
          </button>
        </header>

        <div className="case-dialog-body">
          <section className="case-dialog-hero">
            <div className="case-dialog-hero-copy">
              <div className="case-dialog-kicker">
                {section.no} / Mobile case study
              </div>
              <h2 id="case-dialog-title">{section.title}</h2>
              <p>{study.role}</p>
              <div className="case-dialog-actions">
                <a
                  className="case-dialog-visit"
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {section.title} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div
              className={
                study.heroImages?.length
                  ? "case-dialog-visual has-screens"
                  : "case-dialog-visual"
              }
              style={
                study.heroBackground
                  ? {
                      backgroundColor: study.heroBackground,
                      borderColor: study.heroBackground,
                    }
                  : undefined
              }
            >
              {study.heroDevice === "iphone16" && study.heroImages?.length ? (
                <div className="case-dialog-iphone">
                  <div className={study.heroIcon ? "case-dialog-iphone-screen has-icon" : "case-dialog-iphone-screen"}>
                    <img
                      src={study.heroImages[0]}
                      alt={`${section.title} app screen`}
                    />
                    <IOSStatusBar
                      background={study.heroStatusColor || "#fafafa"}
                      foreground={study.heroStatusForeground}
                    />
                    <span className="case-dialog-island" aria-hidden="true" />
                  </div>
                </div>
              ) : study.heroImages?.length ? (
                study.heroImages.map((src, index) => (
                  <img
                    key={src}
                    className="case-dialog-screenshot"
                    src={src}
                    alt={`${section.title} app screen ${index + 1}`}
                  />
                ))
              ) : study.heroImage ? (
                <img
                  src={study.heroImage}
                  alt={`${section.title} project preview`}
                />
              ) : (
                <div
                  className="case-dialog-device"
                  aria-label="Project preview unavailable"
                >
                  <div className="case-dialog-screen" aria-hidden="true">
                    <span className="case-dialog-notch" />
                    <small>Project preview</small>
                    <strong>{section.title}</strong>
                    <div className="case-dialog-screen-card">–</div>
                    <span className="case-dialog-screen-line" />
                    <span className="case-dialog-screen-line" />
                    <span className="case-dialog-screen-line" />
                  </div>
                </div>
              )}
            </div>
          </section>

          <div className="case-dialog-facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value || "–"}</strong>
              </div>
            ))}
          </div>

          <section className="case-dialog-section" data-section="overview">
            <div>
              <span className="case-dialog-kicker">01 / Overview</span>
              <h3>Project overview</h3>
            </div>
            <div className="case-dialog-copy">
              <p>{study.description || "–"}</p>
            </div>
          </section>
          {study.projectCase && (
            <section
              className="case-dialog-section"
              data-section="project-case"
            >
              <div>
                <span className="case-dialog-kicker">
                  02 / Project case study
                </span>
                <h3>{study.projectCase.title}</h3>
              </div>
              <div className="case-dialog-project">
                <p>{study.projectCase.context}</p>
                <ol className="case-dialog-list">
                  {study.projectCase.workflow.map((step, index) => (
                    <li key={step.title}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <strong>{step.title}</strong>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {study.projectCase.source && (
                  <a
                    href={study.projectCase.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {section.title} product overview ↗
                  </a>
                )}
              </div>
            </section>
          )}
          <section className="case-dialog-section" data-section="contributions">
            <div>
              <span className="case-dialog-kicker">
                {sectionNumber(2)} / Engineering work
              </span>
              <h3>Contributions</h3>
            </div>
            {study.contributions.length ? (
              <ol className="case-dialog-list">
                {study.contributions.map((contribution, index) => (
                  <li key={contribution}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{contribution}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="case-dialog-copy">–</div>
            )}
          </section>
          <section className="case-dialog-section" data-section="technology">
            <div>
              <span className="case-dialog-kicker">
                {sectionNumber(3)} / Technology
              </span>
              <h3>Tools used across the delivery lifecycle.</h3>
            </div>
            <div className="case-dialog-tech-groups">
              {technologyGroups.map((group) => {
                const matching = tools.filter((tool) =>
                  group.tools.includes(tool),
                );
                return (
                  <div className="case-dialog-tech-group" key={group.name}>
                    <h4>{group.name}</h4>
                    <div className="case-dialog-tech">
                      {(matching.length ? matching : ["–"]).map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          <section className="case-dialog-section" data-section="outcome">
            <div>
              <span className="case-dialog-kicker">
                {sectionNumber(4)} / Outcome
              </span>
              <h3>Impact of engineering contributions.</h3>
            </div>
            <ul className="case-dialog-bullets">
              {study.outcomes.map((outcome) => (
                <li key={outcome}>
                  <p>{outcome}</p>
                </li>
              ))}
            </ul>
          </section>
          <footer className="case-dialog-footer">
            <button type="button" onClick={onClose}>
              ← Back to projects
            </button>
            <a href={study.link} target="_blank" rel="noopener noreferrer">
              Visit {section.title} ↗
            </a>
          </footer>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
