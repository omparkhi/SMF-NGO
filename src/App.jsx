import BusinessGrowthOrbit from "./components/common/BusinessGrowthOrbit";
import Navbar from "./components/layout/Navbar";
import AgencyIntro from "./components/pages/AgencyIntro";
import Footer from "./components/pages/Footer";
import GetInTouch from "./components/pages/GetInTouch";
import Hero from "./components/pages/Hero";
import ImpactStats from "./components/pages/ImpactStats";
import PortfolioSection from "./components/pages/PortfolioSection";
import ServicesSection from "./components/pages/Services";
import SolutionsPackages from "./components/pages/SolutionsPackages";
import TestimonialsSection from "./components/pages/TestimonialsSection";

export default function App() {
  return (
    // <div>
    //   <h2 className="text-3xl text-blue-500 font-semibold text-leading">
    //     Smart Foundation
    //   </h2>

    //   <h1 className="font-heading text-7xl">Build Modern Digital Products</h1>
    //   <p className="font-body text-lg">
    //     We create scalable software experiences.
    //   </p>
    // </div>
    <>
      <Navbar />
      <main>
        <Hero />
        <ImpactStats />
        <ServicesSection />
        <SolutionsPackages />
        <PortfolioSection />
        <TestimonialsSection />
        <GetInTouch />
        <Footer />
      </main>
    </>
  );
}
