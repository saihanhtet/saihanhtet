import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Journey from "@/components/site/Journey";
import About from "@/components/site/About";
import Work from "@/components/site/Work";
import Projects from "@/components/site/Projects";
import Learning from "@/components/site/Learning";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import "@/components/site/site.css";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Journey />
        <About />
        <Work />
        <Projects />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
