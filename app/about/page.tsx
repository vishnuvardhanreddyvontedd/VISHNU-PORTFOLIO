import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { profile, skillGroups } from "../data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Vishnu Vardhan Reddy's background, technical strengths, and approach to full stack product development.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell narrow">
          <span className="kicker">About me</span>
          <h1>A product-minded developer who enjoys the <span className="serif-accent">whole puzzle.</span></h1>
          <p>I move comfortably between interface details, application logic, data models, and the practical work of shipping.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell about-grid">
          <div className="about-intro">
            <div className="about-monogram">VV</div>
            <div className="about-facts">
              <span><MapPin size={17} /> {profile.location}</span>
              <span><GraduationCap size={17} /> B.Tech CSE · 2026</span>
            </div>
          </div>
          <div className="about-copy">
            <h2>I care about how the entire experience fits together.</h2>
            <p>My work at Siris Apps has taken me through authentication, onboarding, booking systems, real-time updates, QR ticketing, multi-tenant access control, and the final layer of testing that makes a feature dependable.</p>
            <p>I enjoy translating designs and product requirements into interfaces that feel considered, then connecting them to clean data flows using Firebase, Supabase, Prisma, PostgreSQL, and MySQL.</p>
            <p>I am currently completing my B.Tech in Computer Science and Engineering at Bheema Institute of Technology & Science, with a CGPA of 7.5.</p>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="shell">
          <div className="section-heading"><div><span className="kicker">Technical toolkit</span><h2>Tools I use to ship.</h2></div></div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell next-step">
          <h2>See how those skills show up in production.</h2>
          <Link href="/experience" className="button button-primary">View experience <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
