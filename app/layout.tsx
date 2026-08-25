import "./globals.css";
import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import Footer from "./components/footer";
import Navbar from "./components/navigation";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "Vishnu Vardhan Reddy | Full Stack Developer",
    template: "%s | Vishnu Vardhan Reddy",
  },
  description:
    "Portfolio of Vishnu Vardhan Reddy Vonteddu, a Full Stack Developer building production mobile and web applications with Flutter, React, Next.js, Firebase, and Supabase.",
  keywords: ["Vishnu Vardhan Reddy", "Full Stack Developer", "Flutter Developer", "Next.js Developer", "React Developer"],
  openGraph: {
    title: "Vishnu Vardhan Reddy | Full Stack Developer",
    description: "Production-focused mobile and web development with Flutter, React, and Next.js.",
    type: "website",
  },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
