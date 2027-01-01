import { useEffect } from "react";
import { focusMainOnHash, focusRememberedSection } from "@/lib/focusMainOnHash";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import BuildsSection from "@/components/sections/BuildsSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import JaaliBackground from "@/components/features/JaaliBackground";

const Index = () => {
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView();
    };

    scrollToHash();
    focusMainOnHash();
    focusRememberedSection();
    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("hashchange", focusMainOnHash);
    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("hashchange", focusMainOnHash);
    };
  }, []);

  return (
    <div className="home-jaali isolate min-h-screen bg-background">
      <JaaliBackground />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <BuildsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
