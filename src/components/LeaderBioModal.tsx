import React, { useEffect, useId, useRef } from 'react';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface LeaderProfile {
  name: string;
  role: string;
  group: 'Dewan Pembina' | 'Dewan Pengawas' | 'Dewan Eksekutif' | 'Board of Trustees' | 'Supervisory Board' | 'Executive Board';
  image: string;
  shortDesc: string;
  bio: string[];
  focusAreas: string[];
  responsibilities: string[];
}

interface LeaderBioModalProps {
  leader: LeaderProfile | null;
  onClose: () => void;
}

export const LeaderBioModal: React.FC<LeaderBioModalProps> = ({ leader, onClose }) => {
  const { isEn } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Open/close native <dialog> declaratively when selected leader changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (leader) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [leader]);

  // Native close event sync (handles Esc, back gesture, light dismiss, and buttons)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Progressive enhancement fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const initials = leader
    ? leader.name
        .split(' ')
        .map((w) => w[0])
        .filter((c) => /[A-Za-z]/.test(c))
        .slice(0, 2)
        .join('') || leader.name.charAt(0)
    : '';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="w-full max-w-[94vw] md:max-w-3xl rounded-3xl shadow-2xl outline-none"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {leader && (
        <div className="relative bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-2xl flex flex-col md:grid md:grid-cols-12 max-h-[90dvh]">
          {/* Close Button (Fixed top-right inside modal) */}
          <form method="dialog" className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
            <button
              type="submit"
              autoFocus
              aria-label={isEn ? 'Close biography' : 'Tutup biografi'}
              className="w-9 h-9 rounded-full bg-white/95 md:bg-stone-100/90 hover:bg-sky-800 text-slate-700 hover:text-white border border-stone-200 shadow-sm flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
            >
              <X className="w-4 h-4" />
            </button>
          </form>

          {/* Left / Top Column: Portrait Card */}
          <div className="md:col-span-5 bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#0a437a] text-white p-5 sm:p-6 md:p-7 flex flex-row md:flex-col items-center md:items-stretch gap-4 md:gap-5 shrink-0">
            <div className="relative w-24 sm:w-28 md:w-full aspect-[3/4] rounded-2xl overflow-hidden bg-sky-950/60 border border-white/20 shadow-lg shrink-0 flex items-center justify-center">
              {leader.image ? (
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <span className="text-2xl sm:text-3xl font-extrabold text-sky-200">
                  {initials}
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#03203c]/60 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="flex-1 md:flex-none space-y-2 md:space-y-2.5 pr-7 md:pr-0">
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-widest text-sky-200 bg-white/10 border border-white/15 px-2.5 py-1 rounded-full font-bold">
                <Sparkles className="w-3 h-3 shrink-0" />
                {leader.group}
              </span>

              {/* Visible name & role summary on mobile next to portrait */}
              <div className="md:hidden space-y-1">
                <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {leader.name}
                </p>
                <p className="text-xs text-sky-200 font-semibold leading-snug">
                  {leader.role}
                </p>
              </div>

              {/* Focus tags */}
              <div className="hidden md:flex flex-wrap gap-1.5 pt-1">
                {leader.focusAreas.map((area, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-medium text-sky-100 bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right / Bottom Column: Scrollable Biography Content */}
          <div className="md:col-span-7 p-5 sm:p-6 md:p-8 overflow-y-auto flex flex-col justify-between gap-5">
            <div className="space-y-5">
              {/* Heading (accessible title referenced by aria-labelledby) */}
              <div className="border-b border-stone-200/80 pb-4 md:pr-8">
                <span className="text-[11px] uppercase tracking-widest text-sky-800 font-bold block">
                  {leader.role}
                </span>
                <h1
                  id={titleId}
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug mt-1"
                >
                  {leader.name}
                </h1>
              </div>

              {/* Mobile-only Focus Tags */}
              <div className="flex md:hidden flex-wrap gap-1.5">
                {leader.focusAreas.map((area, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold text-sky-900 bg-sky-50 border border-sky-200/70 px-2.5 py-1 rounded-lg"
                  >
                    {area}
                  </span>
                ))}
              </div>

              {/* Biography Paragraphs */}
              <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
                {leader.bio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Key Mandate / Responsibilities */}
              {leader.responsibilities.length > 0 && (
                <div className="bg-stone-50/90 border border-stone-200/80 rounded-2xl p-4 sm:p-5 space-y-2.5">
                  <h2 className="text-[11px] uppercase tracking-widest text-sky-900 font-extrabold">
                    {isEn ? 'Key Roles & Focus at SBF' : 'Peran & Fokus Utama di SBF'}
                  </h2>
                  <ul className="space-y-2">
                    {leader.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between gap-3">
              <span className="text-[11px] text-stone-500 font-medium">
                Sovereign Blue Foundation &bull; Jakarta
              </span>
              <form method="dialog">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-900 hover:bg-sky-800 text-white text-xs font-bold transition-colors cursor-pointer active:scale-95"
                >
                  {isEn ? 'Close' : 'Tutup'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
