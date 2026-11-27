import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Mail, Instagram, CheckCircle2, Building2, UtensilsCrossed } from 'lucide-react';
import { BusinessMode } from '../data/demoData';

interface InquiryModalProps {
  isOpen: boolean;
  defaultMode: BusinessMode;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  defaultMode,
  onClose,
}) => {
  const [businessType, setBusinessType] = useState<BusinessMode>(defaultMode);
  const [propertyName, setPropertyName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [cityArea, setCityArea] = useState('Médina / Marrakech');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setBusinessType(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FAF8F4] text-[#1A1A1A] border border-white/15 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="px-5 sm:px-6 py-4 bg-[#111111] text-[#FAF8F4] flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#E8A088] font-medium">
              Artifex · Marrakech
            </p>
            <h3 id="inquiry-modal-title" className="font-editorial text-2xl font-semibold">
              Demander un aperçu gratuit
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Fermer la fenêtre"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs sm:text-sm text-[#1A1A1A]/75 leading-relaxed">
                Recevez votre maquette interactive personnalisée sous 48h avec vos photos et
                tarifs, sans engagement.
              </p>

              <div>
                <span className="block text-xs font-semibold text-[#1A1A1A]/80 mb-2">
                  Type d’établissement
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBusinessType('riad')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      businessType === 'riad'
                        ? 'bg-[#111111] text-[#FAF8F4] border-[#111111]'
                        : 'bg-white text-[#1A1A1A]/75 border-[#1A1A1A]/15 hover:border-[#1A1A1A]/30'
                    }`}
                  >
                    <Building2 className="w-4 h-4 text-[#C66B4E] shrink-0" />
                    <span>Riad &amp; Maison</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBusinessType('restaurant')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      businessType === 'restaurant'
                        ? 'bg-[#111111] text-[#FAF8F4] border-[#111111]'
                        : 'bg-white text-[#1A1A1A]/75 border-[#1A1A1A]/15 hover:border-[#1A1A1A]/30'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4 text-[#C66B4E] shrink-0" />
                    <span>Restaurant &amp; Café</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1">
                    Nom de l’établissement *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={
                      businessType === 'riad' ? 'Ex : Riad Dar Zellige' : 'Ex : Café Atlas'
                    }
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1">
                    Quartier / Ville
                  </label>
                  <input
                    type="text"
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1">
                  WhatsApp ou Email de contact *
                </label>
                <input
                  type="text"
                  required
                  placeholder="+212 6 ... ou direction@monriad.ma"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1">
                  Lien Instagram ou site actuel (optionnel)
                </label>
                <input
                  type="text"
                  placeholder="@votrecompte ou lien Google Maps"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C66B4E] hover:bg-[#AD573B] text-white font-medium text-sm py-3.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Envoyer ma demande d’aperçu</span>
              </button>

              <div className="pt-2 border-t border-[#1A1A1A]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1A1A1A]/65">
                <a
                  href="https://wa.me/212602445081"
                  target="_blank"
                  rel="noreferrer"
                  className="whitespace-nowrap hover:text-[#111111]"
                >
                  WhatsApp : +212 6 02 44 50 81
                </a>
                <div className="flex items-center gap-3">
                  <a
                    href="mailto:artifex.marrakech@gmail.com"
                    className="inline-flex items-center gap-1 hover:text-[#111111]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#C66B4E]" />
                    artifex.marrakech@gmail.com
                  </a>
                  <a
                    href="https://www.instagram.com/artifex.marrakech/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#111111]"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#C66B4E]" />
                    @artifex.marrakech
                  </a>
                </div>
              </div>
            </form>
          ) : (
            <div className="py-4 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-editorial text-2xl font-semibold text-[#111111]">
                  Demande enregistrée pour {propertyName || 'votre établissement'}
                </h4>
                <p className="text-sm text-[#1A1A1A]/75 leading-relaxed">
                  Notre équipe à Marrakech prépare votre aperçu personnalisé (
                  {businessType === 'riad' ? 'Riad & Maison' : 'Restaurant & Café'}) sous 48h et
                  vous contactera sur <strong>{contactInfo}</strong>.
                </p>
              </div>
              <div className="rounded-2xl bg-[#E8E4DC]/65 p-3.5 text-xs text-[#1A1A1A]/80 space-y-1">
                <p>
                  Contact direct : <strong>artifex.marrakech@gmail.com</strong> ·{' '}
                  <strong>@artifex.marrakech</strong>
                </p>
                <p className="whitespace-nowrap">
                  WhatsApp :{' '}
                  <a
                    href="https://wa.me/212602445081"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline decoration-[#1A1A1A]/25 underline-offset-2"
                  >
                    +212 6 02 44 50 81
                  </a>
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full rounded-xl bg-[#111111] hover:bg-[#242424] text-white font-medium text-sm py-3 cursor-pointer"
              >
                Fermer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
