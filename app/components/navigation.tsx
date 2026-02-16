"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (path: string) =>
    `relative text-base font-semibold tracking-wide group transition-all duration-300
     ${
       pathname === path
         ? "text-black"
         : "text-gray-600 hover:text-black"
     }`;

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Brand */}
        <Link
          href="/"
          className="relative text-2xl md:text-3xl font-bold tracking-wide text-black group transition-all duration-300 hover:tracking-wider"
        >
          Vishnu's Portfolio
          <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black transition-all duration-500 ease-out group-hover:w-full"></span>
        </Link>

        {/* Nav Links */}
        <div className="flex gap-8">
          <Link href="/home"className={linkStyle("/home")}>
            Home
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black transition-all duration-500 ease-out group-hover:w-full"></span>
          </Link>

          <Link href="/about" className={linkStyle("/about")}>
            About
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black transition-all duration-500 ease-out group-hover:w-full"></span>
          </Link>

          <Link href="/projects" className={linkStyle("/projects")}>
            Projects
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black transition-all duration-500 ease-out group-hover:w-full"></span>
          </Link>

          <Link href="/contact" className={linkStyle("/contact")}>
            Contact
            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-black transition-all duration-500 ease-out group-hover:w-full"></span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
