import React from 'react';
import { INTERNSHIP } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-14 sm:py-20 bg-[#EFECE1]/60 border-b border-[#DDD8C9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Role & Organization */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              02. Internship &amp; Production Ownership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B241E] mb-3">
              {INTERNSHIP.organization}
            </h2>
            <p className="text-base font-semibold text-[#1B241E] mb-1">
              {INTERNSHIP.role}
            </p>
            <p className="text-sm text-[#526056] mb-5">
              {INTERNSHIP.platform}
            </p>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#1B241E]/85 mb-6">
              {INTERNSHIP.summary}
            </p>

            <div className="pt-4 border-t border-[#DDD8C9]">
              <p className="text-xs font-semibold text-[#526056] mb-1.5">
                Production Stack
              </p>
              <p className="text-sm text-[#1B241E] leading-relaxed">
                {INTERNSHIP.stack.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right Column: 4 Engineering Pillars Separated by Hairlines */}
          <div className="lg:col-span-7 bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {INTERNSHIP.responsibilities.map((item, idx) => (
                <div
                  key={item.title}
                  className="pt-4 sm:pt-0 border-t sm:border-t-0 border-[#EFECE1] first:border-t-0 first:pt-0"
                >
                  <div className="font-mono text-xs text-[#3D6B4F] tabular-nums mb-1.5">
                    0{idx + 1}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1B241E] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#526056]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
