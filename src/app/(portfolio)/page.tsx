import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Services from "@/components/portfolio/Services";
import Work from "@/components/portfolio/Work";
import Reviews from "@/components/portfolio/Reviews";
import Cta from "@/components/portfolio/Cta";
import ContactSection from "@/components/portfolio/ContactSection";

const Home = () => {
  return (
    <main className="w-full pt-20 bg-slate-50 dark:bg-[#0B0F17] transition-colors">
      <div className="flex flex-col w-full">
        <Hero />
        <About />
        <Services />
        <Work />
        <Reviews />
        <Cta />
        <ContactSection />
      </div>
    </main>
  );
};
export default Home;
