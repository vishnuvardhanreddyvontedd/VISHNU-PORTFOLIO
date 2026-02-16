import FadeIn from "./fadein";
import Link from "next/link";

export default function Profile() {
  return (
    <FadeIn>
     <section className="pt-10pb pb-35 bg-auto">
    
      <div className="max-w-6xl mx-45 px-6">

        <h2 className="text-5xl font-bold leading-tight">
          Full Stack Developer
        </h2>

        <p className="text-lg text-white leading-relaxed">
          I build scalable, high-performance web applications using
          Next.js, TypeScript, and modern frontend technologies.
        </p>

        <div className="mt-8 flex gap-5">
         <Link href="/projects">
  <button className="px-6 py-3 bg-amber-50 text-black rounded-md hover:bg-gray-800 hover:text-white transition duration-300">
    View Projects
  </button>
</Link>

          <button>
          <a
          href="/resume.pdf"
          download
         className="px-6 py-3 bg-amber-50 text-black rounded-md hover:bg-gray-800 transition"
>
          Download Resume
          </a>
          </button>

          
        </div>
      </div>
      </section>
   
            
    </FadeIn>
  );
}
