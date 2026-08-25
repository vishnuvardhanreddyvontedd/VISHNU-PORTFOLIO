import type { Metadata } from "next";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Vishnu Vardhan Reddy for full stack, Flutter, React, and Next.js development opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-hero">
        <div className="shell narrow">
          <span className="kicker">Contact</span>
          <h1>Let&apos;s make the next thing <span className="serif-accent">worth using.</span></h1>
          <p>I am open to full-time opportunities and thoughtful product collaborations across mobile and web.</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="shell contact-grid">
          <div className="contact-primary">
            <span className="kicker">Best way to reach me</span>
            <a href={`mailto:${profile.email}`} className="email-link">{profile.email} <ArrowUpRight /></a>
            <p>Send a little context about the role, product, or problem. I will get back to you as soon as I can.</p>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><Mail size={20} /><span>Email<strong>{profile.email}</strong></span></a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone size={20} /><span>Phone<strong>{profile.phone}</strong></span></a>
            <div><MapPin size={20} /><span>Location<strong>{profile.location}</strong></span></div>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="shell social-cards">
          <a href={profile.linkedin} target="_blank"><Linkedin /><span>LinkedIn<small>Professional profile</small></span><ArrowUpRight /></a>
          <a href={profile.github} target="_blank"><Github /><span>GitHub<small>Code and projects</small></span><ArrowUpRight /></a>
          <a href="/resume.pdf" target="_blank"><span className="resume-icon">CV</span><span>Resume<small>View the full PDF</small></span><ArrowUpRight /></a>
        </div>
      </section>
    </>
  );
}
