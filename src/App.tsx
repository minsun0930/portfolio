import { useState } from "react";
import { ProjectModal } from "./components/common/Modal";
import { Footer } from "./components/layouts/Footer";
import { Header } from "./components/layouts/Header";
import AboutSection from "./sections/AboutSection";
import { HeroSection } from "./sections/HeroSection";
import { ProjectSection } from "./sections/ProjectsSection";
import { SkillsSection } from "./sections/SkillsSection";
import type { ProjectItem } from "./data/projects";

function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 ">
        <Header />
        <main className="flex-1">
          <div className="max-w-300 w-full mx-auto px-4">
            <section>
            <HeroSection />
          </section>
          <section id="about"> 
            <AboutSection />
          </section>
          </div>
          
          <section id="skills">
            <SkillsSection />
          </section>
          <section id="projects">
            <ProjectSection onSelectProject={(project) => setSelectedProject(project)} />
          </section>
        </main>
        <Footer />


        <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
