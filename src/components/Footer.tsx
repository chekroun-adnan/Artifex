import React from 'react';
import { Mail, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { ArtifexLogo } from './ArtifexLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-[#E8E4DC] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <ArtifexLogo light />
            <p className="text-xs sm:text-sm text-[#E8E4DC]/65 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
              <span>Marrakech — Réservations directes &amp; Menus QR multilingues</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="https://wa.me/212602445081"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#E8E4DC]/85 hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#C66B4E] shrink-0" />
              <span>+212 6 02 44 50 81</span>
            </a>
            <a
              href="mailto:artifex.marrakech@gmail.com"
              className="inline-flex items-center gap-2 text-[#E8E4DC]/85 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C66B4E] shrink-0" />
              <span>artifex.marrakech@gmail.com</span>
            </a>
            <a
              href="https://www.instagram.com/artifex.marrakech/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#E8E4DC]/85 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#C66B4E] shrink-0" />
              <span>@artifex.marrakech</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#E8E4DC]/50">
          <span>© {new Date().getFullYear()} Artifex · Marrakech</span>
          <span>Zéro commission OTA · FR · EN · AR</span>
        </div>
      </div>
    </footer>
  );
};
