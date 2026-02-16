import Navbar from "../components/navigation";
import Footer from "../components/footer";
import SectionTitle from "../components/sectiontitle";
import PageWrapper from "../components/pagewrapper";
import ContactPage from "../components/contact";
import Profile from "../components/profile";




export default function AboutPage() {
  return (
    <>
      <Navbar />
    <PageWrapper>
      <main className="pt-32 pb-24">
        <div className="max-w-10xl mx-auto px-50 space-y-24">
          
          {/* Introduction */}
          <section>
            <SectionTitle title="About Me" />
            <p className="text-lg text-white leading-relaxed">
            I am a results-driven Full Stack Developer specializing in Next.js, React, and TypeScript, focused on building scalable and performance-optimized web applications. I create responsive, user-friendly interfaces with clean architecture and modern rendering techniques like SSR and SSG. With strong TypeScript expertise, I ensure maintainable, type-safe, and reliable code across both frontend and backend. I design structured APIs, manage data efficiently, and implement secure authentication systems. My goal is to deliver high-quality, future-ready solutions that align with business objectives and provide seamless user experiences.
            </p>

          </section>

          
          {/* Skills */}
          <section>
            <SectionTitle title="Technical Skills" />
            <div className="flex flex-wrap gap-4">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-5 py-2 border rounded-md text-sm transition duration-300 hover:bg-black hover:text-white"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </section>
         
        </div>
      </main>
      <Profile/>
      <ContactPage/>
      </PageWrapper>
      <Footer />
    </>
  );
}
