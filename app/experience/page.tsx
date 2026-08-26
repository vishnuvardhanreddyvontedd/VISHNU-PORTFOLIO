import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience and education of full stack developer Vishnu Vardhan Reddy Vonteddu.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero shell">
        <p className="kicker">Experience</p>
        <div className="page-hero-grid">
          <h1 className="page-title">Building, shipping,<br />and learning.</h1>
          <p className="page-lead">Production experience across mobile and web, with ownership from interface implementation through data and authentication.</p>
        </div>
      </section>
      <section className="section shell timeline">
        <article className="timeline-card">
          <div className="timeline-marker" />
          <div className="timeline-meta">
            <strong>Aug 2025 — May 2026</strong>
            <span>Galiveedu, India</span>
          </div>
          <div className="timeline-content">
            <h2>Full Stack Developer</h2>
            <h3>Siris Apps</h3>
            <ul>
              <li>Built authentication, onboarding, booking, and QR ticket generation features across four production applications, including Campout, GateFlow, and Kidjar.</li>
              <li>Developed responsive interfaces from Figma designs using React.js, Next.js, Flutter, and Tailwind CSS.</li>
              <li>Implemented single-slot booking protection and real-time updates with PostgreSQL and Supabase.</li>
              <li>Built secure, organization-scoped GateFlow access for Admin, Staff, Student, and Security roles.</li>
              <li>Integrated location and Maps features into Campout for campsite discovery and navigation.</li>
              <li>Conducted feature and regression testing, resolved bugs, and contributed to sprint planning and product discussions.</li>
            </ul>
          </div>
        </article>
        <article className="timeline-card">
          <div className="timeline-marker" />
          <div className="timeline-meta">
            <strong>2022 — 2026</strong>
            <span>Andhra Pradesh, India</span>
          </div>
          <div className="timeline-content">
            <h2>B.Tech in Computer Science & Engineering</h2>
            <h3>Bheema Institute of Technology & Science, Adoni · GPA 7.5</h3>
            <p className="section-copy">
              Built a strong foundation in software engineering principles, relational databases, web development technologies, and analytics while applying those skills directly in real-world production environments.
            </p>
          </div>
        </article>
      </section>
    </>
  );
}
