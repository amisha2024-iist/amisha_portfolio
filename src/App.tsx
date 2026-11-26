/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutAndLearning } from './components/AboutAndLearning';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PlaceholderNoticeModal, ProjectModal } from './components/PortfolioModals';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectItem } from './data/portfolioData';

interface PlaceholderInfo {
  title: string;
  note: string;
  fieldHint: string;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [placeholderInfo, setPlaceholderInfo] = useState<PlaceholderInfo | null>(null);

  const handleOpenPlaceholderModal = (title: string, note: string, fieldHint: string) => {
    setPlaceholderInfo({ title, note, fieldHint });
  };

  return (
    <div className="min-h-screen bg-[#090C12] text-[#F1F4F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#7C6DF2] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onOpenPlaceholderModal={handleOpenPlaceholderModal} />
        <AboutAndLearning />
        <SkillsSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onOpenPlaceholderModal={handleOpenPlaceholderModal}
        />
        <ExperienceSection />
        <ContactAndFooter onOpenPlaceholderModal={handleOpenPlaceholderModal} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenPlaceholderModal={handleOpenPlaceholderModal}
      />

      <PlaceholderNoticeModal
        info={placeholderInfo}
        onClose={() => setPlaceholderInfo(null)}
      />
    </div>
  );
}
