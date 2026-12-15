import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="pt-14 pb-10 sm:pt-20 sm:pb-12 bg-[#EFECE1]/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#DDD8C9]">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#3D6B4F] mb-2">
              07. Contact &amp; Availability
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B241E] max-w-xl mb-4">
              Open to AI Engineering &amp; Backend Systems Roles.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526056] max-w-xl">
              Available for full-time 2027 engineering roles, research collaborations, and production AI or backend systems internships.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EFECE1]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B241E] hover:text-[#3D6B4F] truncate"
              >
                <Mail className="w-4 h-4 text-[#3D6B4F] shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1B241E] bg-[#EFECE1] hover:bg-[#DDD8C9] rounded-md transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#3D6B4F]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#526056]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm text-[#526056]">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-[#1B241E] font-mono text-xs tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#3D6B4F]" />
                <span>{PROFILE.phone}</span>
              </a>
              <span className="text-xs">{PROFILE.location}</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FBF9F3] bg-[#3D6B4F] hover:bg-[#2F553E] rounded-lg cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#1B241E] bg-[#EFECE1] hover:bg-[#DDD8C9] rounded-lg"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#1B241E] bg-[#EFECE1] hover:bg-[#DDD8C9] rounded-lg"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#526056]">
          <p>© {new Date().getFullYear()} Santu Patra · Heritage Institute of Technology</p>
          <div className="flex items-center gap-5">
            <a href="#projects" className="hover:text-[#1B241E]">
              Projects
            </a>
            <a href="#experience" className="hover:text-[#1B241E]">
              Experience
            </a>
            <a href="#merged-prs" className="hover:text-[#1B241E]">
              Merged PRs
            </a>
            <a href="#timeline" className="hover:text-[#1B241E]">
              Timeline
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
