import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Github,
  GraduationCap,
  Layers3,
  MapPin,
  Music2,
  Sparkles,
  X,
} from "lucide-react";
import PortfolioWorld from "./components/PortfolioWorld.jsx";
import {
  education,
  experience,
  highlights,
  profile,
  projects,
  recognitions,
  skillGroups,
  zones,
} from "./data/portfolio.js";

function Header({ activeZone, onZoneSelect }) {
  return (
    <header className="game-header">
      <a className="brand-lockup" href="#home" onClick={() => onZoneSelect(0)}>
        <span className="brand-icon">
          RA<span>.</span>
        </span>
        <span className="brand-copy">
          <strong>RAJE ABHILASH</strong>
          <small>ENGINEER / WORLD BUILDER</small>
        </span>
      </a>
      <nav className="zone-nav" aria-label="Portfolio zones">
        {zones.map((zone, index) => (
          <button
            aria-current={activeZone === index ? "page" : undefined}
            className={activeZone === index ? "is-active" : ""}
            key={zone.coordinate}
            onClick={() => onZoneSelect(index)}
            type="button"
          >
            <span>{zone.coordinate}</span>
            {zone.short}
          </button>
        ))}
      </nav>
      <a className="resume-link" href={profile.resume} download>
        <ArrowDownToLine size={15} />
        <span>RESUME</span>
      </a>
    </header>
  );
}

function PanelHeading({ zone, title, description, id, accessibleTitle }) {
  return (
    <div className="panel-heading">
      <p className="zone-kicker">
        <span className="kicker-spark">✳</span> {zone}
      </p>
      <h1 aria-label={accessibleTitle} id={id}>
        {title}
      </h1>
      <p className="panel-description">{description}</p>
    </div>
  );
}

function HomePanel({ active, onZoneSelect }) {
  return (
    <section
      aria-hidden={!active}
      aria-labelledby="zone-title-home"
      className="zone-slide zone-slide-home"
      inert={!active}
    >
      <div className="zone-panel home-panel">
        <p className="zone-kicker">
          <span className="status-dot" /> PLAYER ONE ONLINE <span className="divider">/</span> PUNE,
          INDIA
        </p>
        <h1 aria-label="I build intelligent things." id="zone-title-home" className="hero-title">
          I build
          <br />
          <em>intelligent</em>
          <br />
          things.
        </h1>
        <p className="hero-description">
          {profile.name} — an AI &amp; full-stack software engineer shaping useful products, from
          resilient platforms to playful machine-learning experiences.
        </p>
        <div className="hero-buttons">
          <button className="button button-lime" onClick={() => onZoneSelect(2)} type="button">
            <Sparkles size={16} /> Explore the world <ArrowRight size={15} />
          </button>
          <a className="button button-quiet" href={profile.github} target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="hero-stats" aria-label="Selected career highlights">
          {highlights.map((highlight) => (
            <div className="hero-stat" key={highlight.label}>
              <strong>{highlight.value}</strong>
              <span>{highlight.label}</span>
            </div>
          ))}
        </div>
        <div className="world-hint">
          <span className="hint-keys">
            <kbd>←</kbd>
            <kbd>→</kbd>
          </span>
          MOVE THROUGH THE WORLD
          <ChevronDown size={13} className="hint-turn" />
        </div>
      </div>
      <div className="hero-floating-note" aria-hidden="true">
        <span className="note-line" />
        <span>IDEA → SYSTEM → EXPERIENCE</span>
      </div>
    </section>
  );
}

function CareerPanel({ active }) {
  return (
    <section
      aria-hidden={!active}
      aria-labelledby="zone-title-career"
      className="zone-slide"
      inert={!active}
    >
      <div className="zone-panel career-panel">
        <PanelHeading
          id="zone-title-career"
          accessibleTitle="Built in the real world."
          zone="ZONE 01 / CAREER"
          title={
            <>
              Built in the
              <br />
              <em>real world.</em>
            </>
          }
          description="From co-founding a health-tech product to leading software engineering for banking platforms."
        />
        <div className="career-timeline">
          {experience.map((role, index) => (
            <article className="career-entry" key={role.organization}>
              <div className="timeline-marker">
                <span>0{index + 1}</span>
                <span className="timeline-stem" />
              </div>
              <div className="career-entry-copy">
                <div className="career-meta">
                  <span>{role.period}</span>
                  <span>
                    <MapPin size={11} /> {role.location}
                  </span>
                </div>
                <h2>{role.role}</h2>
                <h3>{role.organization}</h3>
                <p>{role.detail}</p>
                <div className="metric-row">
                  {role.metrics.map((metric) => (
                    <div className="metric-chip" key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="ambient-label ambient-label-right">IMPACT / MEASURED IN PRODUCTION</div>
    </section>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-card-index">{project.number}</span>
        <span className="project-card-year">{project.year}</span>
      </div>
      <div className={`project-emblem emblem-${project.number}`}>
        <span className="emblem-ring" />
        <span className="emblem-core">{project.name.slice(0, 1)}</span>
        <span className="emblem-orbit" />
      </div>
      <p className="project-category">{project.category}</p>
      <h2>{project.name}</h2>
      <p className="project-card-description">{project.description}</p>
      <div className="project-tag-row">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <button
        aria-label={`Open ${project.name} details`}
        className="project-open"
        onClick={() => onOpen(project)}
        type="button"
      >
        OPEN PROJECT <ArrowUpRight size={14} />
      </button>
    </article>
  );
}

function ProjectsPanel({ active, onProjectOpen }) {
  return (
    <section
      aria-hidden={!active}
      aria-labelledby="zone-title-projects"
      className="zone-slide zone-slide-projects"
      inert={!active}
    >
      <div className="zone-panel projects-panel">
        <PanelHeading
          id="zone-title-projects"
          accessibleTitle="Choose your next portal."
          zone="ZONE 02 / PROJECT SELECT"
          title={
            <>
              Choose your
              <br />
              <em>next portal.</em>
            </>
          }
          description="A selection of shipped ideas, active explorations, and engineering experiments. Open a card to inspect the system."
        />
        <div className="project-deck" aria-label="Project collection">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} onOpen={onProjectOpen} />
          ))}
        </div>
        <p className="deck-hint">
          <ArrowLeft size={12} /> DRAG OR SHIFT + SCROLL TO EXPLORE ALL PROJECTS{" "}
          <ArrowRight size={12} />
        </p>
      </div>
    </section>
  );
}

function ToolkitPanel({ active }) {
  return (
    <section
      aria-hidden={!active}
      aria-labelledby="zone-title-toolkit"
      className="zone-slide"
      inert={!active}
    >
      <div className="zone-panel toolkit-panel">
        <PanelHeading
          id="zone-title-toolkit"
          accessibleTitle="Tools that connect."
          zone="ZONE 03 / TOOLKIT"
          title={
            <>
              Tools that
              <br />
              <em>connect.</em>
            </>
          }
          description="A practical toolkit across intelligent systems, product engineering, data, and cloud delivery."
        />
        <div className="toolkit-map">
          <div className="map-core">
            <span className="core-orbit" />
            <Code2 size={26} />
            <strong>SHIP</strong>
          </div>
          {skillGroups.map((group, index) => (
            <article className={`skill-node skill-node-${group.color}`} key={group.label}>
              <div className="skill-node-head">
                <span className="skill-node-number">0{index + 1}</span>
                <span className="skill-node-pulse" />
              </div>
              <h2>{group.label}</h2>
              <div className="skill-chips">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
          <span className="map-link map-link-one" aria-hidden="true" />
          <span className="map-link map-link-two" aria-hidden="true" />
          <span className="map-link map-link-three" aria-hidden="true" />
        </div>
      </div>
      <div className="ambient-label ambient-label-right">BUILD / CONNECT / DELIVER</div>
    </section>
  );
}

function ImpactPanel({ active }) {
  return (
    <section
      aria-hidden={!active}
      aria-labelledby="zone-title-impact"
      className="zone-slide"
      inert={!active}
    >
      <div className="zone-panel impact-panel">
        <PanelHeading
          id="zone-title-impact"
          accessibleTitle="More than the code."
          zone="ZONE 04 / IMPACT"
          title={
            <>
              More than
              <br />
              <em>the code.</em>
            </>
          }
          description="A few signals from products, teams, and learning that shaped the engineer I am today."
        />
        <div className="impact-layout">
          <div className="impact-stats" aria-label="Selected impact metrics">
            <div className="impact-stat impact-stat-large">
              <span>PRODUCT REACH</span>
              <strong>
                5K<span>+</span>
              </strong>
              <small>Aahar app downloads</small>
              <div className="impact-meter">
                <i style={{ width: "82%" }} />
              </div>
            </div>
            <div className="impact-stat">
              <span>USER RETENTION</span>
              <strong>
                94<span>%</span>
              </strong>
              <small>Aahar product metric</small>
              <div className="impact-meter">
                <i style={{ width: "94%" }} />
              </div>
            </div>
            <div className="impact-stat">
              <span>PLATFORM RELIABILITY</span>
              <strong>
                99.9<span>%</span>
              </strong>
              <small>Banking platform uptime</small>
              <div className="impact-meter">
                <i style={{ width: "99.9%" }} />
              </div>
            </div>
          </div>
          <div className="impact-side">
            <div className="education-card">
              <div className="card-overline">
                <GraduationCap size={14} /> EDUCATION
              </div>
              {education.map((item) => (
                <article className="education-item" key={item.qualification}>
                  <span>{item.period}</span>
                  <h2>{item.qualification}</h2>
                  <p>{item.institution}</p>
                  <small>{item.result}</small>
                </article>
              ))}
            </div>
            <div className="recognition-card">
              <div className="card-overline">
                <Award size={14} /> RECOGNITION & CURIOSITY
              </div>
              <ul>
                {recognitions.map((recognition) => (
                  <li key={recognition}>
                    <Check size={12} /> {recognition}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <a className="contact-link" href={`mailto:${profile.email}`}>
          <Music2 size={15} /> LET&apos;S BUILD SOMETHING GOOD <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    modalRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const focusable = modalRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        aria-labelledby="project-modal-title"
        aria-modal="true"
        className="project-modal"
        ref={modalRef}
        role="dialog"
        tabIndex="-1"
      >
        <div className="modal-depth-frame">
          <div className="modal-topline">
            <span>
              <Layers3 size={13} /> PROJECT FILE / {project.number}
            </span>
            <button aria-label="Close project details" className="modal-close" onClick={onClose}>
              <X size={17} />
            </button>
          </div>
          <div className="modal-content">
            <div className={`modal-emblem emblem-${project.number}`}>
              <span className="emblem-ring" />
              <span className="emblem-core">{project.name.slice(0, 1)}</span>
              <span className="emblem-orbit" />
            </div>
            <div className="modal-project-copy">
              <p className="project-category">
                {project.category} <span>/</span> {project.year}
              </p>
              <h2 id="project-modal-title">{project.name}</h2>
              <p className="modal-description">{project.description}</p>
              <div className="modal-metrics">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
              <div className="modal-flow" aria-label={`${project.name} system flow`}>
                {project.flow.map((step, index) => (
                  <div className="flow-step" key={step}>
                    <span>0{index + 1}</span>
                    <strong>{step}</strong>
                    {index < project.flow.length - 1 && <ArrowRight size={13} />}
                  </div>
                ))}
              </div>
              <div className="modal-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="modal-actions">
                {project.repository ? (
                  <a
                    className="button button-lime"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel} <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="no-repository">
                    <BriefcaseBusiness size={14} /> Project notes from resume
                  </span>
                )}
                <button className="button button-quiet" onClick={onClose} type="button">
                  Back to world <ArrowLeft size={14} />
                </button>
              </div>
            </div>
          </div>
          <div className="modal-bottomline">
            <span>RAJE ABHILASH / ENGINEERING ARCHIVE</span>
            <span>PRESS ESC TO CLOSE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorldControls({ activeZone, onZoneSelect }) {
  return (
    <div className="world-controls">
      <div className="world-counter">
        <span>WORLD</span>
        <strong>{String(activeZone + 1).padStart(2, "0")}</strong>
        <span>/ {String(zones.length).padStart(2, "0")}</span>
      </div>
      <div className="progress-rail" aria-label={`Zone ${activeZone + 1} of ${zones.length}`}>
        {zones.map((zone, index) => (
          <button
            aria-label={`Go to ${zone.label}`}
            aria-current={activeZone === index ? "step" : undefined}
            className={activeZone === index ? "is-active" : ""}
            key={zone.coordinate}
            onClick={() => onZoneSelect(index)}
            type="button"
          />
        ))}
      </div>
      <div className="control-arrows">
        <button
          aria-label="Previous zone"
          disabled={activeZone === 0}
          onClick={() => onZoneSelect(activeZone - 1)}
          type="button"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          aria-label="Next zone"
          disabled={activeZone === zones.length - 1}
          onClick={() => onZoneSelect(activeZone + 1)}
          type="button"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [activeZone, setActiveZone] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef(null);

  const onZoneSelect = useCallback((index) => {
    setActiveZone(Math.max(0, Math.min(zones.length - 1, index)));
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (
        activeProject ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        return;
      }
      if (["ArrowRight", "ArrowDown", "d", "D"].includes(event.key)) {
        event.preventDefault();
        onZoneSelect(activeZone + 1);
      } else if (["ArrowLeft", "ArrowUp", "a", "A"].includes(event.key)) {
        event.preventDefault();
        onZoneSelect(activeZone - 1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject, activeZone, onZoneSelect]);

  function handleWheel(event) {
    if (activeProject || event.target.closest(".project-deck")) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 24) return;
    event.preventDefault();
    const now = Date.now();
    if (now - wheelLockRef.current < 540) return;
    wheelLockRef.current = now;
    onZoneSelect(activeZone + (delta > 0 ? 1 : -1));
  }

  function handleTouchStart(event) {
    if (activeProject) return;
    if (event.target.closest(".project-deck")) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (activeProject || !start || event.target.closest(".project-deck")) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      onZoneSelect(activeZone + (deltaX < 0 ? 1 : -1));
    }
  }

  return (
    <div
      className="world-shell"
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
      onWheel={handleWheel}
    >
      <PortfolioWorld zoneIndex={activeZone} onZoneSelect={onZoneSelect} />
      <div className="world-vignette" aria-hidden="true" />
      <Header activeZone={activeZone} onZoneSelect={onZoneSelect} />
      <main className="world-main" aria-live="polite">
        <div
          className="zone-track"
          style={{ transform: `translate3d(-${activeZone * 100}vw, 0, 0)` }}
        >
          <HomePanel active={activeZone === 0} onZoneSelect={onZoneSelect} />
          <CareerPanel active={activeZone === 1} />
          <ProjectsPanel active={activeZone === 2} onProjectOpen={setActiveProject} />
          <ToolkitPanel active={activeZone === 3} />
          <ImpactPanel active={activeZone === 4} />
        </div>
      </main>
      <div className="world-footer">
        <span className="footer-coordinates">
          <span className="coordinate-pulse" /> X {String(activeZone * 18).padStart(3, "0")}{" "}
          <span>/</span> NEON DISTRICT
        </span>
        <WorldControls activeZone={activeZone} onZoneSelect={onZoneSelect} />
        <span className="footer-hint">
          <span>SCROLL</span> OR <span>← →</span> TO MOVE
        </span>
      </div>
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
