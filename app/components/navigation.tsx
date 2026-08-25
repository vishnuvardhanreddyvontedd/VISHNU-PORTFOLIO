"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand" aria-label="Vishnu portfolio home">
          <span className="brand-mark">VV</span>
          <span>
            Vishnu Vardhan
            <small>Full Stack Developer</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? "nav-link active" : "nav-link"}>
              {link.label}
            </Link>
          ))}
        </nav>

        <a className="nav-cta" href="/resume.pdf" target="_blank">
          Resume <ArrowUpRight size={16} />
        </a>

        <details className="mobile-menu">
          <summary aria-label="Open navigation"><Menu size={22} /></summary>
          <nav>
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            <a href="/resume.pdf" target="_blank">View resume</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
