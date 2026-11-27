import React, { useState } from 'react';
import { QrCode, Smartphone, Globe, Plus, Check, Utensils } from 'lucide-react';
import {
  RESTAURANT_DEMO,
  MenuLanguage,
  MenuCategoryKey,
  formatMad,
} from '../data/demoData';

const LANGUAGES: { code: MenuLanguage; label: string }[] = [
  { code: 'FR', label: 'FR' },
  { code: 'EN', label: 'EN' },
  { code: 'AR', label: 'AR' },
];

const CATEGORIES: MenuCategoryKey[] = ['all', 'starters', 'mains', 'drinks'];

export const RestaurantSimulator: React.FC = () => {
  const [lang, setLang] = useState<MenuLanguage>('FR');
  const [category, setCategory] = useState<MenuCategoryKey>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>(['tajine-agneau']);
  const [imageFailed, setImageFailed] = useState(false);

  const isRtl = lang === 'AR';

  const filteredItems = RESTAURANT_DEMO.items.filter((item) =>
    category === 'all' ? true : item.category === category
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedTotal = RESTAURANT_DEMO.items
    .filter((i) => selectedIds.includes(i.id))
    .reduce((sum, i) => sum + i.priceMad, 0);

  return (
    <div className="rounded-3xl bg-[#1A1A1A] border border-white/10 shadow-2xl shadow-black/50 overflow-hidden">
      <div className="px-4 sm:px-6 lg:px-8 py-3.5 border-b border-white/10 bg-[#151515] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#C66B4E]/15 text-[#E8A088] border border-[#C66B4E]/35 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66B4E]" />
            APERÇU DÉMO
          </span>
          <span className="text-xs text-[#E8E4DC]/65 truncate">
            Menu QR multilingue FR · EN · AR · Sans PDF à zoomer
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-[#E8E4DC]/75 whitespace-nowrap">
          <Smartphone className="w-3.5 h-3.5 text-[#C66B4E]" />
          <span>Aperçu mobile instantané</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 lg:p-8 items-center bg-zellige-subtle">
        <div className="lg:col-span-5 space-y-5 text-[#FAF8F4]">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#E8A088] font-medium">
              Expérience sur table
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight">
              {RESTAURANT_DEMO.name}
            </h3>
            <p className="text-sm text-[#E8E4DC]/75 leading-relaxed">
              Vos clients scannent le chevalet en bois ou laiton, choisissent leur langue en un
              geste et parcourent une carte lisible sans application à télécharger.
            </p>
          </div>

          <div className="rounded-2xl bg-[#121212] border border-white/10 p-4 sm:p-5 flex items-center gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl bg-[#FAF8F4] p-2.5 flex items-center justify-center shadow-inner">
              <svg
                viewBox="0 0 36 36"
                className="w-full h-full text-[#111111]"
                fill="currentColor"
                aria-label="Code QR de démonstration"
              >
                <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6zM24 2h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6zM2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2z" />
                <path d="M15 2h3v3h-3V2zm4 3h3v3h-3V5zm-4 4h4v3h-4V9zm6 4h3v4h-3v-4zM15 15h4v4h-4v-4zm5 5h3v3h-3v-3zm-9 1h3v3h-3v-3zm4 4h4v3h-4v-3zm6 3h3v6h-3v-6zm5-5h4v3h-4v-3zm0 5h3v4h-3v-4zm4-10h4v4h-4v-4zm-4-4h3v3h-3v-3zM2 15h4v3H2v-3zm6 2h4v3H8v-3z" />
              </svg>
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E8A088]">
                <QrCode className="w-3.5 h-3.5 shrink-0" />
                <span>Chevalet Table 07 · Guéliz</span>
              </div>
              <p className="text-sm font-medium text-[#FAF8F4]">
                Testez les langues à droite
              </p>
              <p className="text-xs text-[#E8E4DC]/65">
                Basculer sur <strong className="text-[#FAF8F4]">AR</strong> active l’interface
                arabe complète de droite à gauche (RTL).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-[#E8E4DC]/60 inline-flex items-center gap-1.5 mr-1">
              <Globe className="w-3.5 h-3.5 text-[#C66B4E]" />
              Langue active :
            </span>
            {LANGUAGES.map((l) => {
              const active = lang === l.code;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C66B4E] text-white shadow-sm'
                      : 'bg-white/8 text-[#E8E4DC]/80 hover:bg-white/14'
                  }`}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[420px] rounded-[28px] sm:rounded-[32px] bg-[#FAF8F4] text-[#1A1A1A] border-[6px] border-[#2A2A2A] shadow-2xl shadow-black/70 overflow-hidden">
            <div className="relative h-32 sm:h-36 bg-[#241E1A] overflow-hidden">
              {!imageFailed ? (
                <img
                  src="/images/cafe-atlas-table.jpg"
                  alt="Café & Table Atlas — Cuisine marocaine contemporaine"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#3A261E] to-[#1A1A1A] flex items-center justify-center">
                  <Utensils className="w-8 h-8 text-[#C66B4E]/60" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/35 to-black/25" />

              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111111]/75 backdrop-blur-md text-[11px] font-medium text-[#FAF8F4] border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {RESTAURANT_DEMO.scanBadge[lang]}
                </span>

                <div
                  className="inline-flex items-center rounded-full bg-[#111111]/80 backdrop-blur-md p-0.5 border border-white/15"
                  role="group"
                  aria-label="Sélecteur de langue du menu"
                >
                  {LANGUAGES.map((l) => {
                    const active = lang === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setLang(l.code)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C66B4E] text-white'
                            : 'text-[#E8E4DC]/80 hover:text-white'
                        }`}
                      >
                        {l.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                dir={isRtl ? 'rtl' : 'ltr'}
                className={`absolute bottom-3 inset-x-4 ${isRtl ? 'font-arabic' : ''}`}
              >
                <p className="text-[11px] text-[#E8A088] font-medium">
                  {RESTAURANT_DEMO.tableLabel[lang]}
                </p>
                <h4 className="font-editorial text-xl font-semibold text-[#FAF8F4] leading-tight">
                  {isRtl ? 'مقهى ومطعم أطلس — كيليز' : `${RESTAURANT_DEMO.name} — Guéliz`}
                </h4>
              </div>
            </div>

            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`px-4 pt-3.5 pb-2.5 border-b border-[#1A1A1A]/8 bg-[#F5F2EC] flex items-center gap-1.5 overflow-x-auto ${
                isRtl ? 'font-arabic' : ''
              }`}
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#FAF8F4]'
                        : 'bg-white text-[#1A1A1A]/75 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/25'
                    }`}
                  >
                    {RESTAURANT_DEMO.categories[cat][lang]}
                  </button>
                );
              })}
            </div>

            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`p-4 space-y-2.5 max-h-[310px] overflow-y-auto menu-scroll bg-[#FAF8F4] ${
                isRtl ? 'font-arabic' : ''
              }`}
            >
              {filteredItems.map((item) => {
                const copy = item.translations[lang];
                const isSelected = selectedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-3.5 border transition-all ${
                      isSelected
                        ? 'bg-white border-[#C66B4E]/45 shadow-sm'
                        : 'bg-white/80 border-[#1A1A1A]/8 hover:border-[#1A1A1A]/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          {copy.tag && (
                            <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E8E4DC] text-[#1A1A1A]/80">
                              {copy.tag}
                            </span>
                          )}
                        </div>
                        <h5 className="text-sm font-semibold text-[#111111] leading-snug">
                          {copy.title}
                        </h5>
                        <p className="text-xs text-[#1A1A1A]/65 mt-1 leading-relaxed">
                          {copy.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span
                          dir="ltr"
                          className="text-sm font-bold text-[#111111] whitespace-nowrap tabular-nums"
                        >
                          {formatMad(item.priceMad)}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-label={isSelected ? 'Retirer de la sélection' : 'Ajouter à la sélection'}
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#C66B4E] text-white'
                              : 'bg-[#E8E4DC] text-[#111111] hover:bg-[#111111] hover:text-white'
                          }`}
                        >
                          {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className={`px-4 py-3 bg-[#111111] text-[#FAF8F4] flex items-center justify-between gap-3 ${
                isRtl ? 'font-arabic' : ''
              }`}
            >
              <div className="text-xs">
                <span className="text-[#E8E4DC]/70">
                  {isRtl
                    ? `الاختيار (${selectedIds.length})`
                    : lang === 'EN'
                    ? `Selection (${selectedIds.length})`
                    : `Sélection table (${selectedIds.length})`}
                </span>
              </div>
              <div dir="ltr" className="text-sm font-semibold text-[#FAF8F4] whitespace-nowrap tabular-nums">
                {formatMad(selectedTotal)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
