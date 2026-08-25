import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Code2, MapPin, Smartphone } from "lucide-react";
import FadeIn from "./components/fadein";
import { experienceHighlights, profile, projects } from "./data";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="shell hero-grid">
          <FadeIn>
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" />Available for full-time opportunities</div>
              <h1>I build products that work <span className="serif-accent">beautifully.</span></h1>
              <p>{profile.summary}</p>
              <div className="hero-actions">
                <Link href="/projects" className="button button-primary">Explore my work <ArrowRight size={18} /></Link>
                <Link href="/contact" className="button button-secondary">Let&apos;s talk</Link>
              </div>
              <div className="location-line"><MapPin size={17} />{profile.location}</div>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="hero-panel">
              <div className="portrait-card">
                <span>VV</span>
                <div className="code-chip chip-one">Flutter</div>
                <div className="code-chip chip-two">Next.js</div>
                <div className="code-chip chip-three">Firebase</div>
              </div>
              <div className="metric-card metric-experience"><strong>8+</strong><span>months in production</span></div>
              <div className="metric-card metric-products"><strong>4</strong><span>products delivered</span></div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div><span className="kicker">What I do</span><h2>From idea to reliable product.</h2></div>
            <p>I work across the stack, connecting polished interfaces to secure data flows and production-ready product logic.</p>
          </div>
          <div className="capability-grid">
            <article className="capability-card">
              <Smartphone /><span>01</span><h3>Cross-platform apps</h3>
              <p>Responsive Flutter experiences designed for real-world mobile journeys.</p>
            </article>
            <article className="capability-card featured">
              <Code2 /><span>02</span><h3>Modern web products</h3>
              <p>Fast, accessible React and Next.js interfaces with strong TypeScript foundations.</p>
            </article>
            <article className="capability-card">
              <BriefcaseBusiness /><span>03</span><h3>End-to-end delivery</h3>
              <p>Authentication, data modeling, real-time integrations, testing, and release ownership.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="shell">
          <div className="section-heading light">
            <div><span className="kicker">Selected work</span><h2>Products with real users and real constraints.</h2></div>
            <Link href="/projects" className="text-link">View all projects <ArrowRight size={17} /></Link>
          </div>
          <div className="featured-projects">
            {projects.slice(0, 2).map((project) => (
              <article className="featured-project" key={project.title}>
                <div className="project-topline"><span>{project.number}</span><span>{project.category}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell experience-teaser">
          <div>
            <span className="kicker">Production experience</span>
            <h2>Building at Siris Apps.</h2>
            <p>Working across product, design, data, and QA to deliver features that hold up beyond the demo.</p>
            <Link href="/experience" className="text-link dark-link">Read my experience <ArrowRight size={17} /></Link>
          </div>
          <ul>{experienceHighlights.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="cta-section">
        <div className="shell cta-card">
          <span className="kicker">Have a role or project in mind?</span>
          <h2>Let&apos;s build something useful.</h2>
          <Link href="/contact" className="button button-light">Start a conversation <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
