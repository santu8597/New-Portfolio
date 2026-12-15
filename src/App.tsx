/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { MergedPrsSection } from './components/MergedPrsSection';
import { TimelineSection } from './components/TimelineSection';
import { AchievementsAndSkillsSection } from './components/AchievementsAndSkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#1B241E]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection />
        <ExperienceSection />
        <MergedPrsSection />
        <TimelineSection />
        <AchievementsAndSkillsSection />
      </main>
      <ContactFooter onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
