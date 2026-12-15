import React, { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

const FOCUS_HIGHLIGHTS = [
  {
    id: 'shinigami',
    title: 'Shinigami ML Guard',
    area: 'AI-Agent Security',
    metric: '99.0% accuracy · 2.2% FPR',
    description:
      'Fine-tuned DistilBERT on 10,000 MCP tool-call examples with real-time FastAPI middleware blocking prompt injection.',
    href: '#projects',
  },
  {
    id: 'iifon',
    title: 'IIFON · AIORI Ping',
    area: 'Production Backend & CI/CD',
    metric: 'Django · Celery · Docker',
    description:
      'Owned DNS & network-resource APIs, Celery task migration, worker shutdown fix, and GitHub Actions Self-Hosted Runner CI/CD.',
    href: '#experience',
  },
  {
    id: 'mofa',
    title: 'mofa-org/mofa PRs',
    area: 'Open-Source Systems (Rust)',
    metric: '4 upstream PRs merged',
    description:
      'Resolved async DoraChannel lock contention, RwLock poisoning panics, and added timeout guards across tool execution.',
    href: '#merged-prs',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [activeFocus, setActiveFocus] = useState(0);
  const currentFocus = FOCUS_HIGHLIGHTS[activeFocus];

  return (
    <section id="top" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Typography & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#526056] tracking-wide mb-4">
                {PROFILE.role} <span aria-hidden="true" className="mx-1.5">·</span> {PROFILE.location}
              </p>

              <h1 className="font-serif text-[clamp(2.35rem,4.3vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#1B241E] max-w-2xl mb-6">
                {PROFILE.headline}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#526056] max-w-[62ch] mb-8">
                {PROFILE.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FBF9F3] bg-[#3D6B4F] hover:bg-[#2F553E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B4F]"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#1B241E] bg-[#FBF9F3] hover:bg-[#EFECE1] border border-[#DDD8C9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B4F]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-[#526056]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#3D6B4F] hover:text-[#2F553E] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Botanical Sage Architectural Dossier */}
          <div className="lg:col-span-5">
            <div className="h-full bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EFECE1]">
                  <span className="text-xs font-semibold tracking-wide text-[#3D6B4F]">
                    Engineering Dossier
                  </span>
                  <span className="font-mono text-xs text-[#526056] tabular-nums">
                    B.Tech CSE ’27
                  </span>
                </div>

                {/* Bespoke Sage & Cream Architectural Motif */}
                <div className="my-5 rounded-xl bg-[#EFECE1]/70 border border-[#DDD8C9] p-4 overflow-hidden">
                  <svg
                    viewBox="0 0 360 112"
                    className="w-full h-24 text-[#3D6B4F]"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern
                        id="sage-grid"
                        width="24"
                        height="24"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="#DDD8C9"
                          strokeWidth="0.8"
                        />
                      </pattern>
                    </defs>
                    <rect width="360" height="112" fill="url(#sage-grid)" rx="6" />
                    {/* Clean systems topology lines */}
                    <path
                      d="M 28 56 H 112 M 112 56 C 142 56, 142 28, 176 28 H 244 M 112 56 C 142 56, 142 84, 176 84 H 244 M 244 28 C 276 28, 276 56, 312 56 H 334 M 244 84 C 276 84, 276 56, 312 56"
                      fill="none"
                      stroke="#3D6B4F"
                      strokeWidth="1.6"
                    />
                    <circle cx="28" cy="56" r="5" fill="#FBF9F3" stroke="#3D6B4F" strokeWidth="1.8" />
                    <circle cx="112" cy="56" r="6" fill="#3D6B4F" />
                    <rect x="176" y="18" width="68" height="20" rx="4" fill="#FBF9F3" stroke="#3D6B4F" strokeWidth="1.3" />
                    <rect x="176" y="74" width="68" height="20" rx="4" fill="#DCE7DD" stroke="#3D6B4F" strokeWidth="1.3" />
                    <circle cx="312" cy="56" r="5" fill="#3D6B4F" />
                    <text x="210" y="31" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#1B241E">
                      DistilBERT
                    </text>
                    <text x="210" y="87" textAnchor="middle" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#1B241E">
                      Django/Rust
                    </text>
                  </svg>
                </div>

                {/* Interactive Highlight Selector */}
                <div className="flex items-center gap-1 p-1 bg-[#EFECE1] rounded-lg mb-4">
                  {FOCUS_HIGHLIGHTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveFocus(idx)}
                      className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                        activeFocus === idx
                          ? 'bg-[#FBF9F3] text-[#1B241E] shadow-xs'
                          : 'text-[#526056] hover:text-[#1B241E]'
                      }`}
                    >
                      {item.id === 'shinigami'
                        ? 'Shinigami'
                        : item.id === 'iifon'
                        ? 'IIFON'
                        : 'MoFA PRs'}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h2 className="font-serif text-lg font-semibold text-[#1B241E]">
                      {currentFocus.title}
                    </h2>
                    <span className="font-mono text-xs text-[#3D6B4F] tabular-nums whitespace-nowrap">
                      {currentFocus.metric}
                    </span>
                  </div>
                  <p className="text-xs text-[#526056] mb-2">{currentFocus.area}</p>
                  <p className="text-sm leading-relaxed text-[#1B241E]/85">
                    {currentFocus.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-[#EFECE1] flex items-center justify-between text-xs">
                <span className="text-[#526056]">Heritage Institute of Technology</span>
                <a
                  href={currentFocus.href}
                  className="font-semibold text-[#3D6B4F] hover:text-[#2F553E] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Inspect section</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below Split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#DDD8C9] divide-y sm:divide-y-0 sm:divide-x divide-[#DDD8C9]">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="py-5 px-4 sm:px-6 first:pl-0 last:pr-0">
              <div className="font-mono text-2xl sm:text-3xl font-medium text-[#1B241E] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#3D6B4F]">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-[#526056] leading-snug">
                {metric.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
