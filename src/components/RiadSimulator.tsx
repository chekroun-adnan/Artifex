import React, { useState } from 'react';
import {
  Calendar,
  Users,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Plane,
  Coffee,
  X,
  CheckCircle2,
} from 'lucide-react';
import { RIAD_DEMO, RiadSuiteOption, formatMad } from '../data/demoData';

export const RiadSimulator: React.FC = () => {
  const [selectedSuite, setSelectedSuite] = useState<RiadSuiteOption>(RIAD_DEMO.suites[0]);
  const [imageFailed, setImageFailed] = useState(false);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [guestName, setGuestName] = useState('Camille & Thomas Laurent');
  const [guestEmail, setGuestEmail] = useState('camille.laurent@exemple.fr');
  const [arrivalNote, setArrivalNote] = useState('Vol AT 741 · Arrivée 15h30');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const totalDirect = selectedSuite.directRate * RIAD_DEMO.nights;
  const totalOta = selectedSuite.otaRate * RIAD_DEMO.nights;
  const totalSaved = totalOta - totalDirect;

  const handleOpenBooking = () => {
    setBookingSubmitted(false);
    setBookingDrawerOpen(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  return (
    <div className="relative rounded-3xl bg-[#1A1A1A] border border-white/10 shadow-2xl shadow-black/50 overflow-hidden">
      <div className="px-4 sm:px-6 lg:px-8 py-3.5 border-b border-white/10 bg-[#151515] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#C66B4E]/15 text-[#E8A088] border border-[#C66B4E]/35 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66B4E]" />
            APERÇU DÉMO
          </span>
          <span className="text-xs text-[#E8E4DC]/65 truncate">
            Moteur de réservation directe · Zéro intermédiaire
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
          {RIAD_DEMO.suites.map((suite) => {
            const active = suite.id === selectedSuite.id;
            return (
              <button
                key={suite.id}
                type="button"
                onClick={() => setSelectedSuite(suite)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#E8E4DC] text-[#111111] shadow-sm'
                    : 'text-[#E8E4DC]/75 hover:text-white'
                }`}
              >
                {suite.id === 'ambre' ? 'Suite Ambre' : 'Suite Zellige'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 relative min-h-[270px] sm:min-h-[340px] lg:min-h-[430px] bg-[#221D1A] overflow-hidden">
          {!imageFailed ? (
            <img
              src="/images/riad-suite-ambre.jpg"
              alt="Riad Les Oliviers — Suite Ambre · Patio à Marrakech"
              onError={() => setImageFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2B1F19] via-[#1B1715] to-[#111111] flex items-center justify-center p-8">
              <svg
                viewBox="0 0 240 240"
                className="w-40 h-40 opacity-30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M40 220V105C40 58 76 22 120 22C164 22 200 58 200 105V220"
                  stroke="#C66B4E"
                  strokeWidth="2.5"
                />
                <path
                  d="M68 220V110C68 78 91 52 120 52C149 52 172 78 172 110V220"
                  stroke="#E8E4DC"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-black/25" />

          <div className="relative z-10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111]/75 backdrop-blur-md border border-white/15 text-xs text-[#FAF8F4]">
              <Sparkles className="w-3.5 h-3.5 text-[#C66B4E]" />
              {selectedSuite.surface} · Direct Propriétaire
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#111111]/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#E8E4DC]">
              Médina · Marrakech
            </span>
          </div>

          <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-6 lg:p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-[#E8A088] font-medium mb-1">
              {RIAD_DEMO.propertyName} — {RIAD_DEMO.location}
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FAF8F4] leading-tight">
              {selectedSuite.name}
            </h3>
            <p className="text-sm text-[#E8E4DC]/80 mt-1.5 max-w-md">
              {selectedSuite.subtitle}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#FAF8F4] text-[#1A1A1A] p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#E8E4DC]/65 border border-[#1A1A1A]/10 p-3.5 sm:p-4">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]/60">
                  <Calendar className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                  <span>Dates du séjour</span>
                </div>
                <p className="mt-1.5 text-base sm:text-lg font-semibold text-[#111111] whitespace-nowrap tabular-nums">
                  {RIAD_DEMO.datesLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#1A1A1A]/75 flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                  <span>{RIAD_DEMO.nights} nuits · {RIAD_DEMO.includedBadge}</span>
                </p>
              </div>

              <div className="rounded-2xl bg-[#E8E4DC]/65 border border-[#1A1A1A]/10 p-3.5 sm:p-4">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]/60">
                  <Users className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                  <span>Occupation</span>
                </div>
                <p className="mt-1.5 text-base sm:text-lg font-semibold text-[#111111] whitespace-nowrap">
                  {RIAD_DEMO.guestsLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#1A1A1A]/75 flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                  <span>{RIAD_DEMO.transferBadge}</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#1A1A1A]/10 p-4 sm:p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1A1A1A]/8">
                <span className="text-xs font-medium text-[#1A1A1A]/70">
                  Tarif direct Riad vs. Plateformes OTA
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide bg-[#C66B4E]/12 text-[#AD573B] border border-[#C66B4E]/25 whitespace-nowrap">
                  {selectedSuite.commissionLabel}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-editorial text-3xl sm:text-4xl font-semibold text-[#111111] whitespace-nowrap tabular-nums">
                      {formatMad(selectedSuite.directRate)}
                    </span>
                    <span className="text-sm text-[#1A1A1A]/65 whitespace-nowrap">
                      / nuit
                    </span>
                  </div>
                  <p className="text-xs text-[#1A1A1A]/65 mt-1 tabular-nums">
                    Total {RIAD_DEMO.nights} nuits :{' '}
                    <strong className="text-[#111111] font-semibold whitespace-nowrap">
                      {formatMad(totalDirect)}
                    </strong>{' '}
                    <span className="text-emerald-700 font-medium whitespace-nowrap">
                      ({formatMad(totalSaved)} économisés)
                    </span>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="block text-[11px] uppercase tracking-wider text-[#1A1A1A]/50">
                    Tarif OTA constaté
                  </span>
                  <span className="text-base sm:text-lg font-medium text-[#1A1A1A]/45 line-through whitespace-nowrap tabular-nums">
                    {formatMad(selectedSuite.otaRate)}
                  </span>
                </div>
              </div>

              <ul className="mt-4 pt-3.5 border-t border-[#1A1A1A]/8 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedSuite.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-xs text-[#1A1A1A]/80"
                  >
                    <Check className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 pt-2">
            <button
              type="button"
              onClick={handleOpenBooking}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#111111] hover:bg-[#242424] active:scale-[0.995] text-[#FAF8F4] font-medium text-sm sm:text-base px-5 py-3.5 sm:py-4 transition-all cursor-pointer shadow-lg shadow-black/10"
            >
              <span>Tester la réservation directe</span>
              <ArrowRight className="w-4 h-4 text-[#C66B4E]" />
            </button>
            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#1A1A1A]/55 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C66B4E] shrink-0" />
              <span>Simulation interactive sans paiement — 0% commission OTA</span>
            </p>
          </div>
        </div>
      </div>

      {bookingDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-booking-title"
        >
          <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FAF8F4] text-[#1A1A1A] border border-white/20 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
            <div className="px-5 sm:px-6 py-4 bg-[#111111] text-[#FAF8F4] flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#E8A088]">
                  APERÇU DÉMO · RÉSERVATION DIRECTE
                </span>
                <h4 id="demo-booking-title" className="font-editorial text-xl font-semibold">
                  {RIAD_DEMO.propertyName}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setBookingDrawerOpen(false)}
                aria-label="Fermer la simulation"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="rounded-2xl bg-[#E8E4DC]/70 border border-[#1A1A1A]/10 p-4 mb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-[#111111]">{selectedSuite.name}</p>
                    <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
                      <span className="whitespace-nowrap">{RIAD_DEMO.datesLabel}</span> ·{' '}
                      {RIAD_DEMO.nights} nuits · {RIAD_DEMO.guestsLabel}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-editorial text-2xl font-semibold text-[#111111] whitespace-nowrap tabular-nums">
                      {formatMad(totalDirect)}
                    </p>
                    <p className="text-[11px] font-medium text-[#AD573B] whitespace-nowrap">
                      0 MAD de commission OTA
                    </p>
                  </div>
                </div>
              </div>

              {!bookingSubmitted ? (
                <form onSubmit={handleSubmitBooking} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1.5">
                      Nom du voyageur (exemple modifiable)
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1.5">
                      Email de confirmation
                    </label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1A1A1A]/75 mb-1.5">
                      Détails transfert / heure d’arrivée
                    </label>
                    <input
                      type="text"
                      value={arrivalNote}
                      onChange={(e) => setArrivalNote(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#1A1A1A]/15 px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#C66B4E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#C66B4E] hover:bg-[#AD573B] text-white font-medium text-sm py-3.5 transition-colors cursor-pointer"
                  >
                    Simuler l’envoi de la demande directe
                  </button>
                </form>
              ) : (
                <div className="rounded-2xl bg-white border border-emerald-600/25 p-5 text-center space-y-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h5 className="font-editorial text-2xl font-semibold text-[#111111]">
                    Demande directe simulée avec succès
                  </h5>
                  <p className="text-sm text-[#1A1A1A]/75 leading-relaxed">
                    En production, le réceptionniste du riad reçoit instantanément la fiche
                    complète pour <strong>{guestName}</strong> via WhatsApp &amp; email, sans
                    reverser <strong>{formatMad(totalSaved)}</strong> à une plateforme tierce.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBookingSubmitted(false)}
                      className="flex-1 rounded-xl border border-[#1A1A1A]/15 py-2.5 text-xs font-medium text-[#1A1A1A] hover:bg-[#E8E4DC]/50 cursor-pointer"
                    >
                      Modifier la simulation
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingDrawerOpen(false)}
                      className="flex-1 rounded-xl bg-[#111111] py-2.5 text-xs font-medium text-white hover:bg-[#242424] cursor-pointer"
                    >
                      Retour à l’aperçu
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
