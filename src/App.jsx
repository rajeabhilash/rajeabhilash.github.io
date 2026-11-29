import { useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Github, MoveUpRight } from "lucide-react";
import {
  engineeringLogs,
  profile,
  projects,
  promptAnswers,
  skillGroups,
} from "./data/portfolio.js";
import NeuralVisual from "./components/NeuralVisual.jsx";

const questions = [
  { key: "rag", label: "How do you think about RAG?" },
  { key: "project", label: "What are you building?" },
  { key: "philosophy", label: "What matters in AI products?" },
];

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Raje Abhilash, back to top">
        <span className="wordmark-mark">R.</span>
        <span>RAJE ABHILASH</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#work">Selected work</a>
        <a href="#approach">Approach</a>
        <a href="#stack">Stack</a>
      </nav>
      <a className="header-link" href={profile.resume} download>
        Resume <ArrowDownRight size={14} strokeWidth={1.7} />
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow">
          <span /> AI / PRODUCT ENGINEERING
        </p>
        <h1>
          Building useful
          <br />
          <em>intelligence.</em>
        </h1>
        <p className="hero-description">
          I&apos;m {profile.name}, an AI and full-stack engineer. I bring intelligent systems into
          real products—with thoughtful interfaces, dependable APIs, and the engineering to connect
          them.
        </p>
        <div className="hero-actions">
          <a className="button button-lime" href="#work">
            Explore selected work <ArrowRight size={16} />
          </a>
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="hero-caption">
          <span>IDEA → SYSTEM → EXPERIENCE</span>
          <span>BUILDING AT THE INTERSECTION OF AI &amp; SOFTWARE</span>
        </div>
      </div>
      <NeuralVisual />
      <div className="hero-bottom">
        <span className="hero-bottom-line" />
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-bottom-line" />
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow section-eyebrow">
          <span /> {eyebrow}
        </p>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function QuizSandbox() {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const answers = ["A reranker", "A retriever", "A tokenizer"];

  function chooseAnswer(answer) {
    setSelected(answer);
    setSubmitted(false);
  }

  return (
    <div className="quiz-sandbox">
      <div className="preview-meta">
        <span>EXAMENIA / SAMPLE QUESTION</span>
        <span className="preview-status">
          <span /> LOCAL DEMO
        </span>
      </div>
      <p className="quiz-question">
        Which component finds useful source passages for a RAG answer?
      </p>
      <div className="quiz-options">
        {answers.map((answer, index) => (
          <button
            aria-pressed={selected === answer}
            className={`quiz-option ${selected === answer ? "is-selected" : ""}`}
            key={answer}
            onClick={() => chooseAnswer(answer)}
            type="button"
          >
            <span className="option-index">0{index + 1}</span>
            {answer}
            {selected === answer && <Check className="option-check" size={14} />}
          </button>
        ))}
      </div>
      <div className="quiz-footer">
        <span aria-live="polite">
          {submitted
            ? selected === "A retriever"
              ? "Correct — context comes from retrieval."
              : "Try again — look for the retrieval step."
            : "Sample interaction · no API call"}
        </span>
        <button
          className="quiz-submit"
          disabled={!selected}
          onClick={() => setSubmitted(true)}
          type="button"
        >
          Check answer <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  );
}

function McpSandbox() {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="mcp-sandbox">
      <div className="preview-meta">
        <span>BANKMCP / CONCEPT MAP</span>
        <span className="preview-status">
          <span /> INTERACTIVE
        </span>
      </div>
      <div className="mcp-flow">
        <div className="mcp-node">
          <span className="mcp-node-index">01</span>
          <span className="mcp-node-title">Banking tools</span>
          <span className="mcp-node-note">Server catalogue</span>
        </div>
        <span className={`mcp-connector ${revealed ? "is-active" : ""}`} aria-hidden="true" />
        <div className={`mcp-node ${revealed ? "mcp-node-active" : ""}`}>
          <span className="mcp-node-index">02</span>
          <span className="mcp-node-title">MCP layer</span>
          <span className="mcp-node-note">Tool interface</span>
        </div>
        <span className={`mcp-connector ${revealed ? "is-active" : ""}`} aria-hidden="true" />
        <div className="mcp-node">
          <span className="mcp-node-index">03</span>
          <span className="mcp-node-title">AI client</span>
          <span className="mcp-node-note">Model workflow</span>
        </div>
      </div>
      <div className="mcp-footer">
        <span aria-live="polite">
          {revealed ? "Discover → inspect → connect" : "A conceptual integration path"}
        </span>
        <button
          aria-pressed={revealed}
          className="quiz-submit"
          onClick={() => setRevealed(!revealed)}
          type="button"
        >
          {revealed ? "Reset map" : "Trace the flow"} <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-row ${index % 2 === 1 ? "project-row-reverse" : ""}`}>
      <div className="project-copy">
        <div className="project-index">
          <span>{project.number}</span>
          <span>{project.category}</span>
        </div>
        <h3>
          {project.name}
          <span className="project-period"> / {project.year}</span>
        </h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <a className="project-link" href={project.repository} target="_blank" rel="noreferrer">
          View source <MoveUpRight size={15} />
        </a>
      </div>
      <div className={`project-stage project-stage-${project.preview}`}>
        {project.preview === "challenge" ? <QuizSandbox /> : <McpSandbox />}
      </div>
    </article>
  );
}

function WorkSection() {
  return (
    <section className="content-section work-section" id="work">
      <SectionHeading
        eyebrow="SELECTED WORK / 01—02"
        title={
          <>
            Ideas, made <em>useful.</em>
          </>
        }
        description="A couple of explorations in building with AI: one for learning, one for connecting tools."
      />
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function QuestionsSection() {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const activeAnswer = questions.find((question) => question.key === activeQuestion);

  return (
    <section className="questions-section" id="approach">
      <div className="questions-heading">
        <p className="eyebrow section-eyebrow">
          <span /> NOTES ON THE WORK
        </p>
        <h2>
          Good systems start with <em>good questions.</em>
        </h2>
        <p>Pick a topic for a short note on how I approach building AI software.</p>
      </div>
      <div className="questions-content">
        <div className="question-list" role="group" aria-label="Choose a topic">
          {questions.map((question, index) => (
            <button
              aria-pressed={activeQuestion === question.key}
              className={`question-button ${activeQuestion === question.key ? "is-active" : ""}`}
              key={question.key}
              onClick={() => setActiveQuestion(question.key)}
              type="button"
            >
              <span>0{index + 1}</span>
              {question.label}
              <ArrowUpRight size={14} />
            </button>
          ))}
        </div>
        <div className="answer-panel" aria-live="polite">
          <span className="answer-label">
            {activeAnswer ? activeAnswer.label : "A NOTE FROM RAJE"}
          </span>
          <p>
            {activeQuestion
              ? promptAnswers[activeQuestion]
              : "Thoughtful AI is more than a model call. It is the product decisions, system boundaries, and useful feedback around it."}
          </p>
        </div>
      </div>
    </section>
  );
}

function StackSection() {
  return (
    <section className="content-section stack-section" id="stack">
      <SectionHeading
        eyebrow="TOOLS, NOT TROPHIES"
        title={
          <>
            The stack is a <em>means.</em>
          </>
        }
        description="I choose tools to fit the problem—keeping the interfaces clear and the system easy to understand."
      />
      <div className="stack-groups">
        {skillGroups.map((group, index) => (
          <div className="stack-group" key={group.label}>
            <span className="stack-index">0{index + 1}</span>
            <h3>{group.label}</h3>
            <div className="stack-tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectNotes() {
  return (
    <section className="notes-section">
      <div className="notes-intro">
        <p className="eyebrow section-eyebrow">
          <span /> PROJECT NOTES
        </p>
        <h2>
          Built by learning
          <br />
          <em>in the open.</em>
        </h2>
        <p>Selected milestones from public project activity—not employment history.</p>
      </div>
      <div className="notes-list">
        {engineeringLogs.map((entry) => (
          <article className="note-entry" key={entry.organization}>
            <span className="note-date">{entry.date}</span>
            <div>
              <h3>{entry.role}</h3>
              <p>{entry.detail}</p>
              <span className="note-project">{entry.organization}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#top">
        <span className="wordmark-mark">R.</span>
        <span>RAJE ABHILASH</span>
      </a>
      <p>Software with a point of view.</p>
      <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
        Find me on GitHub <ArrowUpRight size={13} />
      </a>
    </footer>
  );
}

export default function App() {
  return (
    <div className="site-shell" id="top">
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <QuestionsSection />
        <StackSection />
        <ProjectNotes />
      </main>
      <Footer />
    </div>
  );
}
