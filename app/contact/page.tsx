import Navbar from "../components/navigation";
import Footer from "../components/footer";
import SectionTitle from "../components/sectiontitle";
import PageWrapper from "../components/pagewrapper";
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram, FaTwitter } from "react-icons/fa";


export default function ContactPage() {
  return (
    <>
      <Navbar/>
      <PageWrapper>
      <main className="pt-32 pb-24">
        <div className="max-w-8xl mx-auto px-80">
       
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
                  <div className="flex justify-center gap-15 mt-10 text-white">
        <div className="mt-4 space-y-4">
                    <p className="text-white leading-relaxed">
                      You can also contact me via...
                    </p>
        </div>
                
        </div>
      </main>
      </PageWrapper>
      <div className="flex justify-center gap-10 mt-10 text-white">
        <div className="mt-4 space-y-4">
                    <p className="text-white leading-relaxed">
                      
                    </p>
        </div>
        

  <a
    href="https://github.com/yourusername"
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

      
      <Footer/>
     
     </>
  );
}
