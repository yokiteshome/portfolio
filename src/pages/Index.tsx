import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TechStackSection from "@/components/TechStackSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import ThemeToggle from "@/components/ThemeToggle";
import Navbar from "@/components/Navbar";
import WorkGallery from "@/components/WorkGallery";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <ParticleBackground />

      <main className="relative z-10 font-['Figtree']">
        <section id="about">
          <HeroSection />
          <AboutSection />
        </section>
        <section id="projects" className="w-full">
          <WorkGallery />
        </section>

        <section id="projects">
          <ProjectsSection />
        </section>
        <section id="tech" className="font-sans">
          <TechStackSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-neural-primary/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground font-mono">
            © 2026 Yordanos Teshome.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
