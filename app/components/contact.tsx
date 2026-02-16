
import SectionTitle from "../components/sectiontitle";
import PageWrapper from "../components/pagewrapper";
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram, FaTwitter } from "react-icons/fa";


export default function ContactPage() {
  return (
    <>
     
      <PageWrapper>
      <main className="pt-10 pb-10">
        <div className="max-w-6xl mx-45 px-6">
                  <SectionTitle title="Contact" />
        
                  <div className="mt-8 space-y-5">
                    <p className="text-white leading-relaxed">
                      Interested in collaborating or discussing opportunities?
                      Feel free to reach out.
                    </p>
        
                    
                <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=vishnuvonteddu@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-amber-50 text-black rounded-md transition duration-300 hover:bg-gray-800 hover:text-white"
                >
                Email Me
                </a>




                  </div>
                
        </div>
      </main>
      </PageWrapper>
      <div className="flex justify-center gap-8 mt-10 text-white">

        <a
            href="https://github.com/vishnuvardhanreddyvontedd"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition duration-300"
        >
            <FaGithub size={30} />
        </a>

        <a
            href="https://www.linkedin.com/in/v-vishnu-vardhan-reddy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition duration-300"
        >
            <FaLinkedin size={30} />
        </a>

        <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=vishnuvonteddu@gmail.com"
                target="_blank"
            className="hover:scale-110 transition duration-300"
        >
            <FaEnvelope size={30} />
        </a>

        <a
            href="https://x.com/is_vishnu27122"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition duration-300"
        >
            <FaTwitter size={30} />
        </a>

        <a
            href="https://instagram.com/_._mr.mango_01"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition duration-300"
        >
            <FaInstagram size={30} />
        </a>

        </div>

            </>
  );
}
