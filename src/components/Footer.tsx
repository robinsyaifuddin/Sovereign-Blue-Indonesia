import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SITE_INFO as FALLBACK_SITE_INFO } from '../data/siteData';
import { useAppStoreData } from '../hooks/useAppStoreData';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { siteInfo } = useAppStoreData();
  const { isEn } = useLanguage();
  const SITE_INFO = siteInfo || FALLBACK_SITE_INFO;

  return (
    <footer className="bg-[#03203c] text-sky-100/90 pt-14 pb-8 border-t border-sky-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-sky-900/40">

          {/* Kolom 1: Profil Organisasi */}
          <div className="md:col-span-7 space-y-4 pr-0 lg:pr-8">
            <div className="flex items-center gap-3">
              <img
                src="/logo.webp"
                alt={`Logo ${SITE_INFO.name}`}
                className="w-10 h-10 object-contain rounded-lg shrink-0"
              />
              <div>
                <h3 className="font-bold text-lg text-white tracking-tight">
                  {SITE_INFO.name}
                </h3>
              </div>
            </div>

            <p className="text-xs text-sky-200/80 leading-relaxed max-w-xl">
              {isEn
                ? 'Sovereign Blue Foundation (SBF) is a nonprofit foundation based in Jakarta advancing science, artificial intelligence (AI), food security, green energy, conservation, education, and sustainable tourism toward Golden Indonesia 2045.'
                : 'Sovereign Blue Foundation (SBF) adalah yayasan nirlaba di Jakarta yang mempercepat kemajuan ilmu pengetahuan, kecerdasan buatan (AI), ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan menuju Indonesia Emas 2045.'}
            </p>
          </div>

          {/* Kolom 2: Kontak & Wilayah Kerja */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-sky-900/50 pb-2">
              {isEn ? 'Secretariat & Coordination Hub' : 'Sekretariat & Pusat Koordinasi'}
            </h4>
            <ul className="space-y-2.5 text-xs text-sky-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${SITE_INFO.contacts.email}`} className="hover:text-white transition-colors">
                  {SITE_INFO.contacts.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{SITE_INFO.contacts.phone}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright Tengah */}
        <div className="pt-6 flex items-center justify-center text-center text-xs text-sky-300/70">
          <div>
            &copy; {new Date().getFullYear()} Sovereign Blue Foundation. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
