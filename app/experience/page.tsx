import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays } from "lucide-react";
import { experienceHighlights } from "../data";

export const metadata: Metadata = {
  title: "Experience",
  description: "Production experience and professional contributions by Vishnu Vardhan Reddy at Siris Apps.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell narrow">
          <span className="kicker">Experience</span>
          <h1>Product engineering in the <span className="serif-accent">real world.</span></h1>
          <p>Building production features means balancing user experience, technical correctness, changing requirements, and careful QA.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell timeline">
          <aside className="timeline-meta">
            <span><Building2 size={18} /> Siris Apps</span>
            <span><CalendarDays size={18} /> Jan 2024 - Present</span>
            <span>Hyderabad, India</span>
          </aside>
          <article className="timeline-content">
            <span className="role-label">Full Stack Developer</span>
            <h2>Shipping across mobile, web, and backend services.</h2>
            <p>I contribute across four live products, translating product requirements and Figma designs into complete user journeys with reliable data and authentication behind them.</p>
            <ul className="achievement-list">{experienceHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            <div className="impact-grid">
              <div><strong>4</strong><span>production products</span></div>
              <div><strong>4</strong><span>role types in GateFlow</span></div>
              <div><strong>2</strong><span>primary platforms: mobile + web</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="shell work-principles">
          <div><span>01</span><h3>Build for edge cases</h3><p>Booking conflicts, tenant boundaries, and role permissions are product experiences, not just backend details.</p></div>
          <div><span>02</span><h3>Keep users informed</h3><p>Real-time updates and clear status history turn complex workflows into understandable ones.</p></div>
          <div><span>03</span><h3>Test the complete journey</h3><p>The feature is not finished until onboarding, happy paths, regressions, and failure states have been checked.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="shell next-step">
          <h2>Explore the products behind the experience.</h2>
          <Link href="/projects" className="button button-primary">View projects <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
