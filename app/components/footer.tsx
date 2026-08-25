import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="footer-name">Vishnu Vardhan Reddy</Link>
          <p>Building thoughtful products across mobile and web.</p>
        </div>
        <div className="footer-links">
          <Link href="/projects">Projects</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" aria-label="GitHub"><Github size={19} /></a>
          <a href={profile.linkedin} target="_blank" aria-label="LinkedIn"><Linkedin size={19} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Vishnu Vardhan Reddy</span>
        <span>Gurazala, Andhra Pradesh, India</span>
      </div>
    </footer>
  );
}
