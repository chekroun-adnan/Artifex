import React, { useState, useRef, useEffect } from 'react';
import { User, Mail, Instagram, MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { ArtifexLogo } from './ArtifexLogo';

interface HeaderProps {
  onOpenInquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenInquiry }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    if (profileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#111111]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        <a
          href="#"
          className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C66B4E] rounded-md"
          aria-label="Artifex Marrakech — Accueil"
        >
          <ArtifexLogo light />
        </a>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0" ref={popoverRef}>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex items-center justify-center rounded-full bg-[#C66B4E] hover:bg-[#AD573B] active:scale-[0.99] text-white font-medium text-xs sm:text-sm px-3.5 py-2 sm:px-5 sm:py-2.5 transition-all whitespace-nowrap cursor-pointer shadow-sm shadow-black/30"
          >
            Demander un aperçu
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-label="Informations studio Artifex"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-[#E8E4DC] transition-colors cursor-pointer"
            >
              {profileOpen ? <X className="w-4 h-4" /> : <User className="w-4 h-4" />}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2.5 w-72 rounded-2xl bg-[#1A1A1A] border border-white/12 shadow-2xl shadow-black/60 p-4 text-left z-50">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div>
                    <p className="font-editorial text-lg font-semibold text-[#FAF8F4] leading-tight">
                      Artifex Studio
                    </p>
                    <p className="text-xs text-[#E8E4DC]/65 mt-0.5">
                      Marrakech · Digital Hospitality
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Disponible
                  </span>
                </div>

                <div className="py-3 space-y-2.5 text-xs text-[#E8E4DC]/85">
                  <a
                    href="mailto:artifex.marrakech@gmail.com"
                    className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Mail className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                      <span className="truncate">artifex.marrakech@gmail.com</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  </a>
                  <a
                    href="https://www.instagram.com/artifex.marrakech/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Instagram className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                      <span className="truncate">@artifex.marrakech</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  </a>
                  <a
                    href="https://wa.me/212602445081"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <MessageCircle className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                      <span className="whitespace-nowrap">+212 6 02 44 50 81</span>
                    </span>
                    <span className="text-[11px] text-[#E8A088] font-medium shrink-0">WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
