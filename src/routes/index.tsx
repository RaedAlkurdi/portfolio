import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Github,
  Linkedin,
  MapPin,
  Menu,
  X,
  LayoutGrid,
  List,
  SlidersHorizontal,
  GraduationCap,
  Check,
  Copy,
} from "lucide-react";
import { useState } from "react";
import { NeuralFlow } from "@/components/portfolio/NeuralFlow";
import { HeroPhoto } from "@/components/portfolio/HeroPhoto";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { ProjectArt } from "@/components/portfolio/ProjectArt";
import { profile, skills, projects, experience } from "@/content/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raed Alkurdi | Machine learning & applied AI" },
      {
        name: "description",
        content:
          "Machine learning projects, skills and studies by Raed Alkurdi, a Complex Adaptive Systems master's student at Chalmers.",
      },
    ],
  }),
  component: Index,
});

const navigation = [
  ["projects", "Projects"],
  ["about", "About"],
  ["experience", "Education"],
] as const;
const tags = [...new Set(projects.flatMap((project) => project.tags))];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="container-page mast"
      id="top"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a className="wordmark" href="#top" aria-label="Raed Alkurdi, back to top">
        <img src={`${import.meta.env.BASE_URL}mark.svg`} alt="" />
      </a>
      <nav id="navigation" className={open ? "opened" : ""} aria-label="Main navigation">
        {navigation.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <a className="pill dark-ink" href="#contact" onClick={() => setOpen(false)}>
        Get in touch <ArrowUpRight />
      </a>
      <button
        className="menu-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Projects() {
  const [filter, setFilter] = useState("");
  const [grid, setGrid] = useState(true);
  const [workflowHover, setWorkflowHover] = useState(false);
  const [workflowFocus, setWorkflowFocus] = useState(false);
  const shown = projects.filter((project) => !filter || project.tags.includes(filter));
  return (
    <section id="projects" className="container-page block-section" aria-labelledby="selected">
      <div className="section-head">
        <h2 id="selected">Selected projects</h2>
        <div className="view-options">
          <label className="filter">
            <SlidersHorizontal />
            {filter || "All topics"}
            <ChevronDown />
            <select
              aria-label="Filter projects by topic"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="">All topics</option>
              {tags.map((tag) => (
                <option key={tag}>{tag}</option>
              ))}
            </select>
          </label>
          <div className="views" role="group" aria-label="Project layout">
            <button aria-pressed={grid} aria-label="Grid view" onClick={() => setGrid(true)}>
              <LayoutGrid />
            </button>
            <button aria-pressed={!grid} aria-label="List view" onClick={() => setGrid(false)}>
              <List />
            </button>
          </div>
        </div>
      </div>
      <span className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </span>
      <div className={grid ? "gallery" : "project-list"}>
        {shown.map((project) => {
          const i = projects.indexOf(project);
          const hasWorkflowPreview = project.title === "Support Ticket Assistant";
          return (
            <article
              className="project"
              key={project.title}
              onPointerEnter={
                hasWorkflowPreview
                  ? (event) => {
                      if (event.pointerType === "mouse") setWorkflowHover(true);
                    }
                  : undefined
              }
              onPointerLeave={hasWorkflowPreview ? () => setWorkflowHover(false) : undefined}
              onFocus={
                hasWorkflowPreview
                  ? (event) => setWorkflowFocus(event.target.matches(":focus-visible"))
                  : undefined
              }
              onBlur={hasWorkflowPreview ? () => setWorkflowFocus(false) : undefined}
            >
              <ProjectArt
                index={i}
                previewActive={hasWorkflowPreview && grid && (workflowHover || workflowFocus)}
              />
              <div className="project-text">
                <h3>
                  {project.caseStudy ? (
                    <Link to="/projects/purchasing-ai" aria-label="Purchasing AI case study">
                      {project.title}
                      <span className="case-label">
                        Case study <ArrowUpRight />
                      </span>
                    </Link>
                  ) : (
                    <a href={project.github} aria-label={`${project.title} on GitHub`}>
                      {project.title}
                      <ArrowUpRight />
                    </a>
                  )}
                </h3>
                <p>{project.description}</p>
                <ul aria-label="Topics">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <span className="project-action" aria-hidden>
                {project.caseStudy ? "Read case study" : "View on GitHub"} <ArrowUpRight />
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [result, setResult] = useState("");
  return (
    <section id="contact">
      <div className="container-page contact-layout">
        <div>
          <h2>Get in touch</h2>
          <div className="email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button
              aria-label="Copy email address"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(profile.email);
                  setResult("Copied");
                } catch {
                  setResult("Select the email address to copy it.");
                }
                setTimeout(() => setResult(""), 2600);
              }}
            >
              {result === "Copied" ? <Check /> : <Copy />}
            </button>
          </div>
          <div className="social-links">
            {profile.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label === "GitHub" ? <Github aria-hidden /> : <Linkedin aria-hidden />}
                {link.label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
          <p role="status">{result}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="container-page hero" aria-labelledby="name">
          <div className="hero-copy">
            <p className="location">
              <MapPin /> Gothenburg, Sweden
            </p>
            <h1 id="name">{profile.name}</h1>
            <p className="intro">
              MSc student in Complex Adaptive Systems @ Chalmers University of Technology.
            </p>
            <div className="actions">
              <a className="pill" href="#projects">
                View projects <ArrowDown />
              </a>
              {profile.links.map(({ label, href }) => (
                <a key={label} href={href} className="network" aria-label={label}>
                  {label === "GitHub" ? <Github /> : <Linkedin />}
                </a>
              ))}
            </div>
          </div>
          <NeuralFlow />
        </section>

        <Projects />
        <section id="about" className="container-page block-section">
          <div className="bio">
            <div className="portrait">
              <HeroPhoto />
            </div>
            <div>
              <h2>About me</h2>
              <p>{profile.bio}</p>
              <p>{profile.personal}</p>
            </div>
          </div>
          <div className="detail" id="skills">
            <h3>Tools and interests</h3>
            <dl>
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="detail" id="experience">
            <h3>Education</h3>
            <ul>
              {experience.map((item) => (
                <li key={item.role}>
                  <GraduationCap />
                  <div>
                    <h4>{item.role}</h4>
                    <p>{item.org}</p>
                    {item.text && <p>{item.text}</p>}
                    <small>{item.period}</small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="container-page bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
