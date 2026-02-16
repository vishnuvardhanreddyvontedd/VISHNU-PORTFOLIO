import Navbar from "../components/navigation";
import Footer from "../components/footer";
import SectionTitle from "../components/sectiontitle";
import PageWrapper from "../components/pagewrapper";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <PageWrapper>
      <main className="pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle title="Projects" />

          <div className="grid md:grid-cols-2 gap-10">
            <div className="border rounded-xl p-8 transition duration-300 hover:shadow-xl hover:-translate-y-2">
              <h3 className="text-xl font-semibold mb-3 group-hover:text-black transition">

                House Price Prediction
              </h3>
              <p className="text-white leading-relaxed">
                Built a machine learning model using Linear Regression to
                predict house prices based on square footage.
              </p>
            </div>

            <div className="border rounded-xl p-8 transition duration-300 hover:shadow-xl hover:-translate-y-2">
              <h3 className="text-xl font-semibold mb-3 group-hover:text-black transition">

                TypeScript React Dashboard
              </h3>
              <p className="text-white leading-relaxed">
                Built scalable dashboard architecture with reusable components
                and strict TypeScript configuration.
              </p>
            </div>
          </div>
        </div>
      </main>
      </PageWrapper>
      
      <Footer />
    </>
  );
}
