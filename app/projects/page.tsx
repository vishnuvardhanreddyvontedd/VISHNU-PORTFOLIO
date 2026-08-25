import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { projects } from "../data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected mobile and web products built by Vishnu Vardhan Reddy using Flutter, Next.js, Firebase, and Supabase.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell narrow">
          <span className="kicker">Selected projects</span>
          <h1>Work shaped by actual <span className="serif-accent">product needs.</span></h1>
          <p>Booking integrity, multi-tenant permissions, real-time progress, and useful data—not placeholder dashboards.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.title}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <span className="project-category">{project.category}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="tag-row dark-tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
              <ul className="project-highlights">
                {project.highlights.map((highlight) => <li key={highlight}><Check size={16} /> {highlight}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="shell cta-card">
          <span className="kicker">Looking for a developer?</span>
          <h2>I&apos;d like to hear what you&apos;re building.</h2>
          <Link href="/contact" className="button button-light">Contact me <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
