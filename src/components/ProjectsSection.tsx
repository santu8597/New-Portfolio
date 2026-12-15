import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ai-ml' | 'agents-voice'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-14 sm:py-20 border-b border-[#DDD8C9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              01. Selected Engineering Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B241E]">
              AI Systems &amp; Applied ML Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex items-center gap-1 p-1 bg-[#EFECE1] border border-[#DDD8C9] rounded-lg self-start sm:self-auto"
          >
            {[
              { key: 'all', label: 'All Projects' },
              { key: 'ai-ml', label: 'ML Security' },
              { key: 'agents-voice', label: 'Agents & Voice' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key as typeof filter)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#FBF9F3] text-[#1B241E] shadow-xs'
                    : 'text-[#526056] hover:text-[#1B241E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#3D6B4F]/60 ${
                filter === 'all' && index === 0 ? 'lg:col-span-3' : ''
              }`}
            >
              <div>
                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526056] mb-3">
                  <span className="font-semibold text-[#3D6B4F]">{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.stack.slice(0, 4).join(' · ')}</span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#1B241E] mb-1.5">
                  {project.name}
                </h3>
                <p className="text-sm font-medium text-[#526056] mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm leading-relaxed text-[#1B241E]/85 mb-5 max-w-3xl">
                  {project.summary}
                </p>

                {/* Quantitative metrics strip for Shinigami */}
                {project.metrics && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 mb-5 border-y border-[#EFECE1]">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono text-xl font-medium text-[#1B241E] tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-xs text-[#526056] mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#526056] mb-6">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-xs bg-[#3D6B4F] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#EFECE1] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-[#3D6B4F] hover:text-[#2F553E] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
                >
                  Inspect Architecture
                </button>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B241E] hover:text-[#3D6B4F] whitespace-nowrap"
                  >
                    <span>Source on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-[#526056]">Case Study Ready</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B241E]/45 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 sm:p-8 shadow-xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFECE1]">
              <div>
                <p className="text-xs font-semibold text-[#3D6B4F] mb-1">
                  {selectedProject.categoryLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl font-semibold text-[#1B241E]"
                >
                  {selectedProject.name} — {selectedProject.subtitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DDD8C9] bg-[#F7F4EC] text-[#1B241E] hover:bg-[#EFECE1] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#1B241E]/90">
                {selectedProject.summary}
              </p>

              <div>
                <h4 className="text-xs font-semibold text-[#526056] mb-2">
                  Technology Stack
                </h4>
                <p className="text-sm font-medium text-[#1B241E]">
                  {selectedProject.stack.join(' · ')}
                </p>
              </div>

              {selectedProject.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#EFECE1]">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-lg font-medium text-[#1B241E] tabular-nums">
                        {m.value}
                      </div>
                      <div className="text-xs text-[#526056]">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold text-[#526056] mb-2.5">
                  Engineering Execution
                </h4>
                <ul className="space-y-3 text-sm leading-relaxed text-[#1B241E]/85">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-xs bg-[#3D6B4F] shrink-0"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFECE1] flex items-center justify-end gap-3">
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F3] bg-[#3D6B4F] hover:bg-[#2F553E] rounded-lg"
                >
                  <span>Open Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 text-xs font-semibold text-[#1B241E] bg-[#EFECE1] hover:bg-[#DDD8C9] rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
