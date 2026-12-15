import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B241E]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[86vh] bg-[#FBF9F3] border border-[#DDD8C9] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#EFECE1] border-b border-[#DDD8C9] flex items-center justify-between gap-4">
          <div>
            <h3
              id="resume-modal-title"
              className="font-serif text-lg font-semibold text-[#1B241E]"
            >
              Santu Patra — Curriculum Vitae
            </h3>
            <p className="text-xs text-[#526056]">
              AI Engineer · Heritage Institute of Technology (2027)
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumePdfUrl}
              download="Santu_Patra_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FBF9F3] bg-[#3D6B4F] hover:bg-[#2F553E] rounded-lg whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1B241E] bg-[#FBF9F3] hover:bg-[#F7F4EC] border border-[#DDD8C9] rounded-lg whitespace-nowrap"
            >
              <span>Open Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#DDD8C9] bg-[#FBF9F3] text-[#1B241E] hover:bg-[#F7F4EC] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#EFECE1]/40">
          <iframe
            src={PROFILE.resumePdfUrl}
            title="Santu Patra Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
