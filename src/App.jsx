import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Hero from './sections/Hero';
import TerminalSection from './sections/TerminalSection';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="app">
      <a href="#hero" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <div className="section-divider" />

        <TerminalSection onOpenProject={handleOpenProject} />
        <div className="section-divider" />

        <About />
        <div className="section-divider" />

        <Projects onOpenModal={handleOpenProject} />
        <div className="section-divider" />

        <Skills onOpenProject={handleOpenProject} />
        <div className="section-divider" />

        <Experience />
        <div className="section-divider" />

        <Achievements />
        <div className="section-divider" />

        <Contact />
      </main>

      <Footer />

      {/* Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={handleCloseProject}
        />
      )}
    </div>
  );
}
