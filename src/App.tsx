import { useState } from 'react';
import {
  Building2,
  UtensilsCrossed,
  MessageCircle,
  Mail,
  Instagram,
  Clock,
  Sparkles,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { Header } from './components/Header';
import { RiadSimulator } from './components/RiadSimulator';
import { RestaurantSimulator } from './components/RestaurantSimulator';
import { InquiryModal } from './components/InquiryModal';
import { Footer } from './components/Footer';
import { BusinessMode } from './data/demoData';

export function App() {
  const [mode, setMode] = useState<BusinessMode>('riad');
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#111111] text-[#1A1A1A]">
      <Header onOpenInquiry={() => setInquiryOpen(true)} />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#111111] text-[#FAF8F4] bg-zellige-subtle pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full bg-[#C66B4E]/12 blur-[110px]"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#E8E4DC]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C66B4E]" />
                <span>Marrakech · Studio Digital Hospitalité</span>
              </div>

              <h1 className="font-editorial text-[34px] sm:text-5xl lg:text-[56px] font-semibold tracking-tight leading-[1.08] text-[#FAF8F4]">
                Réservations directes.{' '}
                <span className="text-[#E8A088]">Menus QR instantanés.</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#E8E4DC]/80 max-w-2xl mx-auto leading-relaxed">
                Pour les riads et tables d&apos;exception à Marrakech. Zéro commission OTA, cartes{' '}
                <span className="whitespace-nowrap font-medium text-[#FAF8F4]">
                  FR · EN · AR
                </span>
                .
              </p>

              <div className="pt-3 flex justify-center">
                <div
                  className="inline-flex items-center p-1.5 rounded-full bg-[#1A1A1A] border border-white/12 shadow-lg shadow-black/40"
                  role="tablist"
                  aria-label="Choisir le mode de démonstration"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'riad'}
                    onClick={() => setMode('riad')}
                    className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                      mode === 'riad'
                        ? 'bg-[#C66B4E] text-white shadow-md shadow-black/25'
                        : 'text-[#E8E4DC]/75 hover:text-white'
                    }`}
                  >
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>Riad &amp; Maison</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'restaurant'}
                    onClick={() => setMode('restaurant')}
                    className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                      mode === 'restaurant'
                        ? 'bg-[#C66B4E] text-white shadow-md shadow-black/25'
                        : 'text-[#E8E4DC]/75 hover:text-white'
                    }`}
                  >
                    <UtensilsCrossed className="w-4 h-4 shrink-0" />
                    <span>Restaurant &amp; Café</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 lg:mt-12">
              {mode === 'riad' ? <RiadSimulator /> : <RestaurantSimulator />}
            </div>
          </div>
        </section>

        <section
          id="apercu"
          className="bg-[#E8E4DC] text-[#1A1A1A] py-14 sm:py-20 lg:py-24 border-t border-[#1A1A1A]/10"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#FAF8F4] border border-[#1A1A1A]/10 shadow-xl shadow-black/5 p-6 sm:p-10 lg:p-12">
              <div className="max-w-3xl mx-auto text-center space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8E4DC] text-[#1A1A1A] text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#C66B4E]" />
                  <span>Aperçu gratuit sur mesure</span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#111111] leading-[1.12]">
                  Votre riad ou restaurant en ligne sous 48h.
                </h2>

                <p className="text-sm sm:text-base lg:text-lg text-[#1A1A1A]/75 max-w-2xl mx-auto leading-relaxed">
                  Recevez une maquette interactive personnalisée avec vos propres photos et tarifs,
                  sans engagement.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#1A1A1A]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#C66B4E] shrink-0" />
                    <span>0% commission sur vos réservations</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#C66B4E] shrink-0" />
                    <span>Menus QR FR · EN · AR</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#C66B4E] shrink-0" />
                    <span>Prototype livré en 48h</span>
                  </span>
                </div>

                <div className="pt-3 flex flex-col items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C66B4E] hover:bg-[#AD573B] active:scale-[0.99] text-white font-medium text-sm sm:text-base px-6 sm:px-8 py-4 transition-all shadow-lg shadow-[#C66B4E]/25 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span>
                      Demander un aperçu sur WhatsApp{' '}
                      <span className="whitespace-nowrap">(+212 6 02 44 50 81)</span>
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 pt-1 text-xs sm:text-sm text-[#1A1A1A]/75">
                    <a
                      href="https://wa.me/212602445081"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#111111] underline decoration-[#1A1A1A]/25 underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#C66B4E]" />
                      <span>+212 6 02 44 50 81</span>
                    </a>
                    <span className="text-[#1A1A1A]/25" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href="mailto:artifex.marrakech@gmail.com"
                      className="inline-flex items-center gap-1.5 hover:text-[#111111] underline decoration-[#1A1A1A]/25 underline-offset-4 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C66B4E]" />
                      <span>artifex.marrakech@gmail.com</span>
                    </a>
                    <span className="text-[#1A1A1A]/25" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href="https://www.instagram.com/artifex.marrakech/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#111111] underline decoration-[#1A1A1A]/25 underline-offset-4 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C66B4E]" />
                      <span>@artifex.marrakech</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultMode={mode}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}

export default App;
