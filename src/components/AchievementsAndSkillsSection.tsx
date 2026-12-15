import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS, SKILL_GROUPS } from '../data/portfolio';

export const AchievementsAndSkillsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-14 sm:py-20 border-b border-[#DDD8C9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Achievements Honor Roll */}
        <div>
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              05. Competitions &amp; Recognition
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B241E]">
              Hackathon &amp; Ideathon Achievements
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-medium text-[#3D6B4F]">
                      {item.award}
                    </span>
                    <Award className="w-4 h-4 text-[#3D6B4F]" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1B241E] mb-1">
                    {item.event}
                  </h3>
                  <p className="text-xs font-medium text-[#526056] mb-3">
                    {item.organizer}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#1B241E]/80 pt-3 border-t border-[#EFECE1]">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Capabilities Ledger */}
        <div>
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              06. Technical Stack
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1B241E]">
              Capabilities &amp; Tooling
            </h2>
          </div>

          <div className="border-t border-[#DDD8C9] divide-y divide-[#DDD8C9]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4 text-sm font-semibold text-[#1B241E]">
                  {group.category}
                </div>
                <div className="md:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#526056]">
                  {group.items.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
