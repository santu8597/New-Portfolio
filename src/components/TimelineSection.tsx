import React, { useState } from 'react';
import { TIMELINE, TimelineEntry } from '../data/portfolio';

export const TimelineSection: React.FC = () => {
  const [kindFilter, setKindFilter] = useState<
    'all' | 'Internship' | 'Open Source' | 'Competition' | 'Education'
  >('all');

  const items: TimelineEntry[] =
    kindFilter === 'all'
      ? TIMELINE
      : TIMELINE.filter((item) => item.kind === kindFilter);

  return (
    <section id="timeline" className="py-14 sm:py-20 bg-[#EFECE1]/50 border-b border-[#DDD8C9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              04. Chronology &amp; Academic Foundation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B241E]">
              Engineering Timeline
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter timeline entries"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FBF9F3] border border-[#DDD8C9] rounded-lg self-start md:self-auto"
          >
            {[
              { key: 'all', label: 'All Milestones' },
              { key: 'Internship', label: 'Internship' },
              { key: 'Open Source', label: 'Open Source' },
              { key: 'Competition', label: 'Hackathons' },
              { key: 'Education', label: 'Education' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={kindFilter === tab.key}
                onClick={() => setKindFilter(tab.key as typeof kindFilter)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  kindFilter === tab.key
                    ? 'bg-[#3D6B4F] text-[#FBF9F3]'
                    : 'text-[#526056] hover:text-[#1B241E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Vertical Spine Timeline */}
        <div className="relative pl-7 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[7px] sm:before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-[#DDD8C9]">
          {items.map((entry) => (
            <div key={entry.id} className="relative">
              {/* Static Geometric Sage Marker (no pulsing dots) */}
              <span
                aria-hidden="true"
                className="absolute -left-7 sm:-left-10 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs rotate-45 bg-[#F7F4EC] border-2 border-[#3D6B4F]"
              />

              <div className="bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526056]">
                    <span className="font-semibold text-[#3D6B4F]">{entry.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{entry.period}</span>
                    {entry.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{entry.location}</span>
                      </>
                    )}
                  </div>

                  {entry.highlight && (
                    <span className="font-mono text-xs font-medium text-[#1B241E] tabular-nums">
                      {entry.highlight}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1B241E]">
                  {entry.title}
                </h3>
                <p className="text-sm font-medium text-[#526056] mt-0.5 mb-3">
                  {entry.organization}
                </p>
                <p className="text-sm leading-relaxed text-[#1B241E]/85 max-w-3xl">
                  {entry.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
