import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ChevronLeft, ChevronRight, ChevronDown,
  Cpu, Sprout, Zap, ShieldCheck, GraduationCap, Compass, Globe, MousePointerClick
} from 'lucide-react';
import {
  SITE_INFO as FALLBACK_SITE_INFO,
  PROBLEM_POINTS as PROBLEM_POINTS_ID,
  STRATEGIC_SOLUTIONS as STRATEGIC_SOLUTIONS_ID,
  VISION_MISSION as VISION_MISSION_ID,
  STRATEGIC_APPROACHES as STRATEGIC_APPROACHES_ID
} from '../data/siteData';
import {
  PROBLEM_POINTS_EN,
  STRATEGIC_SOLUTIONS_EN,
  VISION_MISSION_EN,
  STRATEGIC_APPROACHES_EN
} from '../data/translations';
import { useAppStoreData } from '../hooks/useAppStoreData';
import { useLanguage } from '../context/LanguageContext';
import { LeaderBioModal, type LeaderProfile } from '../components/LeaderBioModal';
import {
  getDewanPembinaProfiles,
  getDewanPengawasProfile,
  resolvePengurusBio
} from '../data/leaderBios';

export const AboutPage: React.FC = () => {
  const { siteInfo: STORE_SITE_INFO } = useAppStoreData();
  const { lang, isEn } = useLanguage();
  const SITE_INFO = STORE_SITE_INFO || FALLBACK_SITE_INFO;
  const PROBLEM_POINTS = isEn ? PROBLEM_POINTS_EN : PROBLEM_POINTS_ID;
  const STRATEGIC_SOLUTIONS = isEn ? STRATEGIC_SOLUTIONS_EN : STRATEGIC_SOLUTIONS_ID;
  const VISION_MISSION = isEn ? VISION_MISSION_EN : VISION_MISSION_ID;
  const STRATEGIC_APPROACHES = isEn ? STRATEGIC_APPROACHES_EN : STRATEGIC_APPROACHES_ID;
  const DEWAN_PEMBINA_PROFILES = getDewanPembinaProfiles(lang);
  const DEWAN_PENGAWAS_PROFILE = getDewanPengawasProfile(lang);
  const pengurusSliderRef = useRef<HTMLDivElement>(null);
  const [activeMisi, setActiveMisi] = useState(0);
  const [activeSolusi, setActiveSolusi] = useState(0);
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);

  const MISI_META = [
    { icon: Cpu, image: "/hero/hero2.png" },
    { icon: Sprout, image: "/hero/hero3.png" },
    { icon: Zap, image: "/hero/hero4.png" },
    { icon: ShieldCheck, image: "/hero/hero5.png" },
    { icon: GraduationCap, image: "/hero/hero1.png" },
    { icon: Compass, image: "/hero/hero5.png" },
    { icon: Globe, image: "/hero/hero1.png" }
  ];

  const scrollPengurus = (direction: 'left' | 'right') => {
    if (pengurusSliderRef.current) {
      const scrollAmount = 260;
      pengurusSliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen selection:bg-sky-100 selection:text-sky-900">
      
      {/* HERO SECTION — Inspirasi Gambar 2 (Architectural Editorial Hero) */}
      <section className="relative overflow-hidden border-b border-stone-200/70 pt-8 pb-10 md:pt-12 md:pb-12">
        {/* Subtle Concentric Rings Background (Watermark arsitektural) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.04]">
          <div className="w-[600px] h-[600px] rounded-full border border-slate-900"></div>
          <div className="w-[900px] h-[900px] rounded-full border border-slate-900 absolute"></div>
          <div className="w-[1200px] h-[1200px] rounded-full border border-slate-900 absolute"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Headline Utama & Layout Konten Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Sisi Kiri: Main Editorial Headline + Subtext */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-5 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-sky-800 block">
                  {isEn ? 'Foundation Profile • Jakarta, Indonesia' : 'Profil Yayasan • Jakarta, Indonesia'}
                </span>
                <h1 className="text-2xl sm:text-5xl md:text-6xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] sm:leading-[1.08]">
                  Advancing Intelligence, Resilience &amp; Sustainability.
                </h1>
                
                <p className="text-xs sm:text-lg text-stone-600 leading-relaxed font-normal">
                  {isEn
                    ? 'Sovereign Blue Foundation (SBF) is a nonprofit foundation based in Jakarta, Indonesia, dedicated to accelerating science, technology, and sustainable development through research, innovation, education, and cross-sector collaboration.'
                    : 'Sovereign Blue Foundation (SBF) adalah yayasan nirlaba yang berkedudukan di Jakarta, Indonesia, dirancang untuk mempercepat kemajuan ilmu pengetahuan, teknologi, dan pembangunan berkelanjutan melalui riset, inovasi, pendidikan, serta kolaborasi lintas sektor.'}
                </p>
              </div>
            </div>

            {/* Sisi Kanan: Circular Editorial Poster Grid */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[360px] sm:max-w-[390px] relative">
                
                {/* 2-Column Exact Layout: Kolom Kiri & Kolom Kanan */}
                <div className="grid grid-cols-2 gap-3 items-start">
                  
                  {/* KOLOM KIRI */}
                  <div className="space-y-3">
                    {/* Foto Kiri Atas: Busur Lingkaran 90 Derajat Kiri-Atas */}
                    <div className="relative aspect-[3/4] rounded-tl-[145px] overflow-hidden bg-stone-200 border border-stone-200/80 shadow-2xs group">
                      <span className="absolute top-3 left-4 z-10 text-[11px] font-bold text-white drop-shadow-md tracking-wider">
                        '21
                      </span>
                      <img 
                        src="/hero/hero1.png" 
                        alt="Sovereign Blue Foundation Indonesia" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sky-950/90 via-sky-950/40 to-transparent pointer-events-none" />
                    </div>

                    {/* Teks Typography Grid: Pas di bawah foto kiri atas */}
                    <div className="space-y-2.5 pt-1 pr-1">
                      <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-slate-900 leading-none">
                        INTELLIGENCE<br />
                        RESILIENCE<br />
                        SUSTAINABILITY
                      </h3>
                    </div>
                  </div>

                  {/* KOLOM KANAN */}
                  <div className="space-y-3">
                    {/* Foto Kanan Atas: Busur Lingkaran 90 Derajat Kanan-Atas */}
                    <div className="relative aspect-[4/3] rounded-tr-[145px] overflow-hidden bg-stone-200 border border-stone-200/80 shadow-2xs group">
                      <img 
                        src="/hero/hero2.png" 
                        alt="AI & Inovasi Digital Sovereign Blue Foundation" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sky-950/90 via-sky-950/40 to-transparent pointer-events-none" />
                    </div>

                    {/* Foto Kanan Tengah: Persegi Landscape */}
                    <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-stone-200 border border-stone-200/80 shadow-2xs group">
                      <img 
                        src="/hero/hero5.png" 
                        alt="Konservasi, Pendidikan & Pariwisata Berkelanjutan" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sky-950/90 via-sky-950/40 to-transparent pointer-events-none" />
                    </div>
                  </div>

                </div>

                {/* Teks Memanjang ke Samping di Bawah Grid Foto */}
                <div className="pt-2.5 border-t border-stone-200/80 mt-1">
                  <p className="text-[11px] sm:text-xs uppercase font-bold tracking-wider text-stone-700 leading-snug">
                    {isEn
                      ? 'Connecting Tourism, Education, and the Environment for a Sustainable Indonesian Future.'
                      : 'Menghubungkan Pariwisata, Pendidikan, dan Lingkungan untuk Masa Depan Indonesia yang Berkelanjutan.'}
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* OUR PURPOSE AND MANDATE — Editorial Full-Width Card */}
      <section id="purpose-mandate" className="pt-8 pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white rounded-3xl rounded-tr-[64px] rounded-bl-[64px] p-6 sm:p-8 lg:p-10 relative overflow-hidden border border-white/10 shadow-lg space-y-8">
          
          {/* Header Section */}
          <div className="border-b border-white/20 pb-5 max-w-3xl">
            <span className="text-[11px] uppercase tracking-widest text-sky-200 block font-semibold">
              Sovereign Blue Foundation
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mt-1.5 drop-shadow-sm">
              Our Purpose and Mandate
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed mt-3">
              {isEn ? (
                <>With more than 17,000 islands and approximately 1.89 million km² of land connecting the Indian and Pacific Oceans, Indonesia holds a strategic opportunity to serve as a <em>global living laboratory</em> for innovation.</>
              ) : (
                <>Dengan lebih dari 17.000 pulau dan luas daratan sekitar 1,89 juta km² yang menghubungkan Samudra Hindia dan Samudra Pasifik, Indonesia memiliki peluang strategis menjadi laboratorium inovasi berskala global (<em>global living laboratory</em>).</>
              )}
            </p>
          </div>

          {/* Dual Content: Purpose & Mandate (White Cards with Sovereign Blue Text) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
            {/* Purpose */}
            <div className="bg-white border border-sky-100 rounded-2xl p-5 sm:p-6 space-y-3 shadow-md">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-sky-700 font-bold">
                <span className="w-2 h-2 rounded-full bg-sky-600" />
                Our Purpose
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#03203c] leading-snug">
                {isEn
                  ? 'Making Indonesia a Global Living Laboratory'
                  : 'Menjadikan Indonesia Global Living Laboratory'}
              </h3>
              <p className="text-sm text-[#07325b]/85 leading-relaxed">
                {isEn
                  ? 'Accelerating science, technology, and research-driven sustainable development from Indonesia for the world—fostering an inclusive, resilient, and globally competitive society toward Golden Indonesia 2045.'
                  : 'Mempercepat kemajuan ilmu pengetahuan, teknologi, dan pembangunan berkelanjutan berbasis riset dari Indonesia untuk dunia — mendorong terwujudnya masyarakat yang inklusif, tangguh, dan berdaya saing global menuju Indonesia Emas 2045.'}
              </p>
            </div>

            {/* Mandate */}
            <div className="bg-white border border-sky-100 rounded-2xl p-5 sm:p-6 space-y-3 shadow-md">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-sky-700 font-bold">
                <span className="w-2 h-2 rounded-full bg-sky-600" />
                Our Mandate
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#03203c] leading-snug">
                {isEn
                  ? 'Connecting Cross-Sector Collaboration'
                  : 'Penghubung Kolaborasi Lintas Sektor'}
              </h3>
              <p className="text-sm text-[#07325b]/85 leading-relaxed">
                {isEn
                  ? 'Bridging government, universities, research institutions, industry, international organizations, and communities to deliver evidence-based, measurable, and replicable solutions in AI, food security, green energy, conservation, education, and sustainable tourism.'
                  : 'Menjadi penghubung antara pemerintah, perguruan tinggi, lembaga penelitian, dunia usaha, organisasi internasional, dan masyarakat dalam menghadirkan solusi berbasis bukti, terukur, dan dapat direplikasi di bidang kecerdasan buatan (AI), ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan.'}
              </p>
            </div>
          </div>

          {/* Footer Statement */}
          <div className="pt-2 border-t border-white/15">
            <p className="text-xs sm:text-sm font-semibold text-sky-100 tracking-wide">
              {isEn
                ? 'Toward an Inclusive, Resilient, and Globally Competitive Society — Golden Indonesia 2045.'
                : 'Menuju Masyarakat Inklusif, Tangguh, dan Berdaya Saing Global — Indonesia Emas 2045.'}
            </p>
          </div>

        </div>
      </section>

      {/* VISI & MISI — Architectural Editorial 4-Columns (Inspirasi Gambar 2) */}
      <section id="visi-misi" className="py-20 bg-white border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Top Row: Heading Kiri & Box Slab Visi Utama di Sebelah Kanan Atas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sisi Kiri Atas: Headline Besar */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
                {isEn ? (
                  <>Vision 2045 &amp;<br className="hidden sm:inline" /> 7 Strategic Missions</>
                ) : (
                  <>Visi 2045 &amp;<br className="hidden sm:inline" /> 7 Misi Strategis</>
                )}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-md pt-1">
                {isEn
                  ? 'The strategic direction of Sovereign Blue Foundation (SBF) to deliver research-based innovation, technology, and cross-sector collaboration from Indonesia to the world.'
                  : 'Arah gerak Sovereign Blue Foundation (SBF) untuk menghadirkan inovasi berbasis riset, teknologi, dan kolaborasi lintas sektor dari Indonesia ke dunia.'}
              </p>
            </div>

            {/* Sisi Kanan Atas: Box Slab Visi Utama */}
            <div className="lg:col-span-7 bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white p-6 sm:p-8 rounded-3xl border border-white/10 shadow-lg relative overflow-hidden space-y-4">
              <div className="border-b border-white/20 pb-3">
                <span className="text-[11px] uppercase tracking-widest text-sky-200 font-semibold">
                  {isEn ? 'Vision 2045 — Sovereign Blue Foundation' : 'Visi 2045 Sovereign Blue Foundation'}
                </span>
              </div>

              <blockquote className="text-base sm:text-lg md:text-xl font-medium leading-relaxed text-white/95">
                “{VISION_MISSION.vision}”
              </blockquote>
            </div>

          </div>

          {/* Bottom Row: 7 Kartu Misi Strategis Interaktif (Ringkas) */}
          <div className="space-y-4">
            <div className="border-b border-stone-200 pb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-sky-800 font-bold block">
                  {isEn ? 'Seven Strategic Missions' : 'Tujuh Misi Strategis Yayasan'}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-stone-600">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                {isEn ? 'Click a card to view mission details' : 'Klik kartu untuk membuka detail misi'}
              </span>
            </div>

            {/* DESKTOP: Horizontal Interactive Accordion Cards (Ukuran Lebih Kecil / Ringkas) */}
            <div className="hidden lg:flex gap-2.5 h-[290px] items-stretch">
              {VISION_MISSION.missions.map((misi, idx) => {
                const isSelected = activeMisi === idx;
                const meta = MISI_META[idx] || MISI_META[0];
                const IconComp = meta.icon;

                return (
                  <div
                    key={misi.number}
                    onClick={() => setActiveMisi(idx)}
                    className={`group/card relative overflow-hidden cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-2xl h-full ${
                      isSelected
                        ? 'flex-[3.4] bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white shadow-xl border border-sky-400/40 ring-1 ring-sky-400/30'
                        : 'flex-1 bg-gradient-to-b from-[#03203c] via-[#07325b] to-[#021b35] text-white border border-sky-900/40 hover:border-sky-500 hover:shadow-lg'
                    }`}
                  >
                    <img
                      src={meta.image}
                      alt={misi.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                        isSelected
                          ? 'scale-105 opacity-30 filter contrast-125'
                          : 'opacity-25 group-hover/card:opacity-40 group-hover/card:scale-105'
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isSelected
                          ? 'bg-gradient-to-t from-[#03203c]/95 via-[#07325b]/80 to-transparent'
                          : 'bg-gradient-to-b from-[#03203c]/70 via-[#07325b]/65 to-[#021b35]/95 group-hover/card:from-[#03203c]/90 group-hover/card:via-[#07325b]/80'
                      }`}
                    />

                    {isSelected ? (
                      <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between border-b border-white/20 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-white">{misi.number}.</span>
                            <span className="text-[11px] tracking-wider uppercase text-sky-200 font-semibold">
                              {isEn ? `Strategic Mission ${misi.number}` : `Misi Strategis ${misi.number}`}
                            </span>
                          </div>
                          <IconComp className="w-4 h-4 text-white stroke-[1.75]" />
                        </div>

                        <div className="space-y-2.5 my-auto">
                          <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                            {misi.title}
                          </h4>
                          <p className="text-xs sm:text-[13px] text-white/95 leading-relaxed max-w-lg">
                            {misi.desc}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-sky-200">
                          <span>Sovereign Blue Foundation</span>
                          <span>0{idx + 1} / 07</span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative z-10 h-full p-3.5 flex flex-col justify-between items-center text-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <span className="text-xs font-bold text-white">{misi.number}</span>
                          <IconComp className="w-3.5 h-3.5 text-sky-300 stroke-[2]" />
                        </div>

                        <div className="opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform scale-90 group-hover/card:scale-100 flex flex-col items-center gap-0.5">
                          <MousePointerClick className="w-4 h-4 text-white stroke-[2]" />
                          <span className="text-[9px] font-medium text-white/90 tracking-wider">Klik</span>
                        </div>

                        <div className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-1.5">
                          <span className="text-[11px] font-semibold text-white tracking-wide whitespace-nowrap">
                            {misi.title}
                          </span>
                        </div>

                        <div className="w-1.5 h-1.5 rounded-full bg-white/70 group-hover/card:bg-white group-hover/card:scale-125 transition-all" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* MOBILE & TABLET: Interactive Clickable Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
              {VISION_MISSION.missions.map((misi, idx) => {
                const isSelected = activeMisi === idx;
                const meta = MISI_META[idx] || MISI_META[0];
                const IconComp = meta.icon;
                return (
                  <div
                    key={misi.number}
                    onClick={() => setActiveMisi(idx)}
                    className={`relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer p-4 ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white border-sky-400/40 shadow-lg'
                        : 'bg-white text-slate-800 border-stone-200/80 hover:border-sky-600/40 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-sky-200' : 'text-sky-700'}`} />
                        <span className={`text-xs font-bold shrink-0 ${isSelected ? 'text-sky-200' : 'text-sky-800'}`}>
                          {isEn ? `Mission ${misi.number}` : `Misi ${misi.number}`}
                        </span>
                        <span className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                          — {misi.title}
                        </span>
                      </div>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isSelected ? 'rotate-180 text-white' : 'text-stone-500'}`} />
                    </div>
                    {isSelected && (
                      <div className="mt-3 pt-2.5 border-t border-white/15 space-y-1">
                        <h4 className="text-sm font-bold leading-snug text-white">
                          {misi.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-white/90">
                          {misi.desc}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* MASALAH, SOLUSI, PENDEKATAN, ROADMAP & MODEL KEBERLANJUTAN */}
      <section id="strategi" className="py-12 bg-stone-50/40 border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* Masalah yang Dihadapi & Solusi Kami */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-widest text-sky-800 font-bold block">
                Problem Points
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Masalah yang Dihadapi
              </h2>
              <div className="divide-y divide-stone-200 border-t border-b border-stone-200 pt-1">
                {PROBLEM_POINTS.map((prob) => (
                  <div key={prob.number} className="py-3.5 flex items-start gap-3.5">
                    <span className="text-xs font-extrabold text-sky-800 pt-0.5">{prob.number}</span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{prob.title}</h4>
                      <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">{prob.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* Pendekatan Strategis */}
              <div className="space-y-3">
                <h3 className="text-sm uppercase tracking-widest text-sky-900 font-extrabold">
                  {isEn ? 'The SBF Strategic Approaches' : 'Pendekatan Strategis The SBF'}
                </h3>
                <div className="relative w-full overflow-hidden bg-transparent [mask-image:linear-gradient(to_right,transparent,white_6%,white_94%,transparent)]">
                  <div className="flex w-max animate-marquee-rtl items-start py-2">
                    {[...STRATEGIC_APPROACHES, ...STRATEGIC_APPROACHES, ...STRATEGIC_APPROACHES, ...STRATEGIC_APPROACHES].map((app, idx) => (
                      <div
                        key={idx}
                        className="w-64 sm:w-72 shrink-0 px-5 border-l border-stone-200/80 bg-transparent space-y-1"
                      >
                        <h4 className="text-xs font-extrabold text-slate-900">{app.title}</h4>
                        <p className="text-[11px] text-stone-600 leading-relaxed">{app.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-sky-800 font-bold block">
                  {isEn ? 'Our Solutions' : 'Solusi Kami'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                  {isEn ? 'The SBF Exists To:' : 'The SBF Hadir Untuk:'}
                </h2>
              </div>

              {/* DESKTOP: Horizontal Interactive Accordion Cards */}
              <div className="hidden lg:flex gap-2.5 h-[320px] items-stretch">
                {STRATEGIC_SOLUTIONS.map((sol, idx) => {
                  const isSelected = activeSolusi === idx;
                  const meta = MISI_META[idx] || MISI_META[0];
                  const IconComp = meta.icon;
                  const num = `0${idx + 1}`;

                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveSolusi(idx)}
                      className={`group/card relative overflow-hidden cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-2xl h-full ${
                        isSelected
                          ? 'flex-[3.4] bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white shadow-xl border border-sky-400/40 ring-1 ring-sky-400/30'
                          : 'flex-1 bg-gradient-to-b from-[#03203c] via-[#07325b] to-[#021b35] text-white border border-sky-900/40 hover:border-sky-500 hover:shadow-lg'
                      }`}
                    >
                      <img
                        src={meta.image}
                        alt={sol.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                          isSelected
                            ? 'scale-105 opacity-30 filter contrast-125'
                            : 'opacity-25 group-hover/card:opacity-40 group-hover/card:scale-105'
                        }`}
                      />
                      <div
                        className={`absolute inset-0 transition-opacity duration-500 ${
                          isSelected
                            ? 'bg-gradient-to-t from-[#03203c]/95 via-[#07325b]/80 to-transparent'
                            : 'bg-gradient-to-b from-[#03203c]/70 via-[#07325b]/65 to-[#021b35]/95 group-hover/card:from-[#03203c]/90 group-hover/card:via-[#07325b]/80'
                        }`}
                      />

                      {isSelected ? (
                        <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between text-white">
                          <div className="flex items-center justify-between border-b border-white/20 pb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-white">{num}.</span>
                              <span className="text-[11px] tracking-wider uppercase text-sky-200 font-semibold">
                                {isEn ? `Strategic Solution ${num}` : `Solusi Strategis ${num}`}
                              </span>
                            </div>
                            <IconComp className="w-4 h-4 text-white stroke-[1.75]" />
                          </div>

                          <div className="space-y-2.5 my-auto py-1">
                            <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                              {sol.title}
                            </h4>
                            <p className="text-xs sm:text-[13px] text-white/95 leading-relaxed max-w-xl">
                              {sol.desc}
                            </p>
                            <ul className="space-y-1 pt-1 text-xs text-white/90">
                              {sol.points.map((pt, pIdx) => (
                                <li key={pIdx} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 shrink-0" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-sky-200">
                            <span>Sovereign Blue Foundation</span>
                            <span>{num} / 0{STRATEGIC_SOLUTIONS.length}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative z-10 h-full p-3.5 flex flex-col justify-between items-center text-center">
                          <div className="flex flex-col items-center gap-1.5">
                            <span className="text-xs font-bold text-white">{num}</span>
                            <IconComp className="w-3.5 h-3.5 text-sky-300 stroke-[2]" />
                          </div>

                          <div className="opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform scale-90 group-hover/card:scale-100 flex flex-col items-center gap-0.5">
                            <MousePointerClick className="w-4 h-4 text-white stroke-[2]" />
                            <span className="text-[9px] font-medium text-white/90 tracking-wider">Klik</span>
                          </div>

                          <div className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-1.5">
                            <span className="text-[11px] font-semibold text-white tracking-wide whitespace-nowrap">
                              {sol.title}
                            </span>
                          </div>

                          <div className="w-1.5 h-1.5 rounded-full bg-white/70 group-hover/card:bg-white group-hover/card:scale-125 transition-all" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* MOBILE & TABLET: Interactive Clickable Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
                {STRATEGIC_SOLUTIONS.map((sol, idx) => {
                  const isSelected = activeSolusi === idx;
                  const meta = MISI_META[idx] || MISI_META[0];
                  const IconComp = meta.icon;
                  const num = `0${idx + 1}`;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveSolusi(idx)}
                      className={`relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer p-4 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white border-sky-400/40 shadow-lg'
                          : 'bg-white text-slate-800 border-stone-200/80 hover:border-sky-600/40 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-sky-200' : 'text-sky-700'}`} />
                          <span className={`text-xs font-bold shrink-0 ${isSelected ? 'text-sky-200' : 'text-sky-800'}`}>
                            {isEn ? `Solution ${num}` : `Solusi ${num}`}
                          </span>
                          <span className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                            — {sol.title}
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isSelected ? 'rotate-180 text-white' : 'text-stone-500'}`} />
                      </div>
                      {isSelected && (
                        <div className="mt-3 pt-2.5 border-t border-white/15 space-y-2">
                          <h4 className="text-sm font-bold leading-snug text-white">
                            {sol.title}
                          </h4>
                          <p className="text-xs leading-relaxed text-white/90">
                            {sol.desc}
                          </p>
                          <ul className="space-y-1.5 pt-1.5 border-t border-white/15 text-xs text-white/90">
                            {sol.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-300 mt-1.5 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </section>



      {/* STRUKTUR THE SBF */}
      <section id="pengurus" className="py-12 bg-stone-50/50 border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-2">
              <div className="inline-flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-sky-800 font-bold block">
                  {isEn ? 'The SBF Structure' : 'Struktur The SBF'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-[1.12]">
                {isEn ? 'Boards & Executive Leadership' : 'Dewan & Pengelola Yayasan'}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4 lg:text-left">
              <div className="flex items-center gap-6 text-xs sm:text-sm font-semibold text-sky-800">
                <span className="inline-flex items-center gap-1 hover:text-sky-950 transition-colors cursor-default">
                  Sovereign Blue Foundation &rsaquo;
                </span>
                <a href={`https://wa.me/${SITE_INFO.contacts.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
                  {isEn ? 'Contact Secretariat' : 'Hubungi Sekretariat'} &rsaquo;
                </a>
              </div>
            </div>
          </div>

          {/* 1. DEWAN PEMBINA */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 rounded-full bg-sky-700 shrink-0"></div>
                <h3 className="text-xs sm:text-sm uppercase tracking-widest text-sky-900 font-extrabold">
                  {isEn ? 'Board of Trustees' : 'Dewan Pembina'}
                </h3>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-stone-600 uppercase tracking-wider text-right">
                {isEn ? 'Chair & Members of the Board' : 'Ketua & Anggota Dewan Pembina'}
              </span>
            </div>

            {/* Layout 3 Card Sejajar Dewan Pembina */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {DEWAN_PEMBINA_PROFILES.map((profile) => (
                <button
                  key={profile.name}
                  type="button"
                  onClick={() => setSelectedLeader(profile)}
                  className="group relative text-left rounded-3xl overflow-hidden bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:border-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-all duration-300 p-6 flex flex-col justify-between cursor-pointer active:scale-[0.99]"
                >
                  <div className="flex items-start gap-4 w-full">
                    <div className="relative w-20 aspect-[3/4] rounded-2xl overflow-hidden shrink-0 bg-stone-100 border border-stone-200/80 shadow-2xs flex items-center justify-center">
                      <img 
                        src={profile.image} 
                        alt={profile.name} 
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl"></div>
                    </div>

                    <div className="flex-1 space-y-1">
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-sky-900 transition-colors tracking-tight leading-snug">
                        {profile.name}
                      </h4>
                      <p className="text-xs text-sky-800 font-semibold">
                        {profile.role}
                      </p>
                      <p className="text-xs text-stone-600 leading-relaxed font-normal pt-0.5">
                        {profile.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 w-full flex items-center justify-between text-[11px] font-semibold text-sky-800">
                    <span>{isEn ? 'View Biography' : 'Lihat Biografi'}</span>
                    <span className="w-6 h-6 rounded-full bg-stone-50 border border-stone-200 text-slate-700 flex items-center justify-center group-hover:bg-sky-800 group-hover:text-white group-hover:border-sky-800 transition-all duration-300">
                      <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. DEWAN PENGAWAS */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 rounded-full bg-sky-700 shrink-0"></div>
                <h3 className="text-xs sm:text-sm uppercase tracking-widest text-sky-900 font-extrabold">
                  {isEn ? 'Supervisory Board' : 'Dewan Pengawas'}
                </h3>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-stone-600 uppercase tracking-wider text-right">
                {isEn ? 'Oversight & Governance' : 'Pengawasan & Tata Kelola'}
              </span>
            </div>

            {/* Card Frame Dewan Pengawas */}
            <div className="max-w-2xl">
              <button
                type="button"
                onClick={() => setSelectedLeader(DEWAN_PENGAWAS_PROFILE)}
                className="group relative w-full text-left rounded-3xl overflow-hidden bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:border-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between cursor-pointer active:scale-[0.99]"
              >
                <div className="flex items-start gap-4 sm:gap-5 w-full">
                  <div className="relative w-24 aspect-[3/4] sm:w-28 rounded-2xl overflow-hidden shrink-0 bg-stone-100 border border-stone-200/80 shadow-2xs flex items-center justify-center">
                    <img 
                      src={DEWAN_PENGAWAS_PROFILE.image} 
                      alt={DEWAN_PENGAWAS_PROFILE.name} 
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl"></div>
                  </div>

                  <div className="flex-1 space-y-1.5 pt-1">
                    <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-sky-900 transition-colors tracking-tight leading-snug">
                      {DEWAN_PENGAWAS_PROFILE.name}
                    </h4>
                    <p className="text-xs text-sky-800 font-bold">
                      {DEWAN_PENGAWAS_PROFILE.role}
                    </p>
                    <p className="text-xs text-stone-600 leading-relaxed font-normal pt-1">
                      {DEWAN_PENGAWAS_PROFILE.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 w-full flex items-center justify-between text-[11px] font-semibold text-sky-800">
                  <span>{isEn ? 'View Biography' : 'Lihat Biografi'}</span>
                  <span className="w-6 h-6 rounded-full bg-stone-50 border border-stone-200 text-slate-700 flex items-center justify-center group-hover:bg-sky-800 group-hover:text-white group-hover:border-sky-800 transition-all duration-300">
                    <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* 3. PENGURUS / DEWAN EKSEKUTIF */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 rounded-full bg-sky-700"></div>
                <h3 className="text-sm uppercase tracking-widest text-sky-900 font-extrabold">
                  {isEn ? 'Executive Board' : 'Pengurus / Dewan Eksekutif'}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-stone-700">
                  {isEn
                    ? `Total ${SITE_INFO.leadership.pengurus.length} Directors & Officers`
                    : `Total ${SITE_INFO.leadership.pengurus.length} Direktur & Pengurus`}
                </span>
                {/* Navigasi Panah Mobile */}
                <div className="flex xl:hidden items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollPengurus('left')}
                    aria-label={isEn ? 'Scroll left' : 'Geser ke kiri'}
                    className="w-8 h-8 rounded-full bg-white border border-stone-300 text-stone-700 flex items-center justify-center hover:bg-stone-50 active:scale-95 shadow-2xs transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollPengurus('right')}
                    aria-label={isEn ? 'Scroll right' : 'Geser ke kanan'}
                    className="w-8 h-8 rounded-full bg-white border border-stone-300 text-stone-700 flex items-center justify-center hover:bg-stone-50 active:scale-95 shadow-2xs transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Container Cards: 6 Card Sejajar Rapi, Kompak, dan Presisi Frame 3x4 */}
            <div
              ref={pengurusSliderRef}
              className="flex xl:grid xl:grid-cols-6 gap-3.5 overflow-x-auto xl:overflow-x-visible pb-3 xl:pb-0 pt-1 px-1 -mx-1 snap-x snap-mandatory xl:snap-none scrollbar-none scroll-smooth"
            >
              {SITE_INFO.leadership.pengurus.map((item: any, idx: number) => {
                // Mapping nama ke file foto lokal agar selalu pasti tampil
                const photoMap: Record<string, string> = {
                  'nanda': '/Pengurus/nanda.webp',
                  'robin': '/Pengurus/robin.webp',
                  'dimas': '/Pengurus/dimas.webp',
                  'nurwahid': '/Pengurus/dimas.webp',
                  'brayen': '/Pengurus/brayen.webp',
                  'bryan': '/Pengurus/brayen.webp',
                  'ages': '/Pengurus/ages.webp',
                  'pipit': '/Pengurus/pipit.webp',
                  'ambarwati': '/Pengurus/pipit.webp',
                  'dora': '/Pengurus/dora.webp',
                  'ihsan': '/Pengurus/ihsan.webp',
                  'simon': '/Pengurus/simon.webp',
                };
                const lowerName = item.name.toLowerCase();
                const matchedKey = Object.keys(photoMap).find(k => lowerName.includes(k));
                const resolvedPhoto = item.image && !item.image.includes('unsplash.com') && item.image.trim() !== '' 
                  ? item.image 
                  : (matchedKey ? photoMap[matchedKey] : '');
                
                const hasRealPhoto = Boolean(resolvedPhoto);
                const localizedProfile = resolvePengurusBio(item, resolvedPhoto, lang);
                const initials = item.name
                  .split(' ')
                  .map((w: string) => w[0])
                  .filter((c: string) => /[A-Za-z]/.test(c))
                  .slice(0, 2)
                  .join('') || item.name.charAt(0);

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedLeader(localizedProfile)}
                    className="w-[190px] sm:w-[210px] xl:w-auto shrink-0 xl:shrink text-left group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-2xs hover:shadow-md hover:border-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 transition-all duration-300 p-3 flex flex-col justify-between snap-start cursor-pointer active:scale-[0.99]"
                  >
                    <div className="space-y-2.5 w-full">
                      {/* Frame Foto Profile Rasio Aspect 3:4 */}
                      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-stone-100 border border-stone-200/70 flex items-center justify-center">
                        {hasRealPhoto ? (
                          <img
                            src={resolvedPhoto}
                            alt={item.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                            loading="lazy"
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (target.src.endsWith('.webp')) {
                                target.src = target.src.replace('.webp', '.jpeg');
                              } else {
                                target.style.display = 'none';
                              }
                            }}
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-800 font-extrabold flex items-center justify-center text-base shadow-inner">
                            {initials}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-40"></div>
                      </div>

                      {/* Konten Jabatan & Nama Ringkas */}
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-sky-800 font-bold block leading-tight line-clamp-1" title={localizedProfile.role}>
                          {localizedProfile.role}
                        </span>
                        <h4 className="text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-sky-900 transition-colors tracking-tight leading-snug line-clamp-2" title={item.name}>
                          {item.name}
                        </h4>
                      </div>
                    </div>

                    {/* Footer Card Kompak */}
                    <div className="mt-3 pt-2.5 border-t border-stone-100 w-full flex items-center justify-between text-[10px] font-semibold text-sky-800">
                      <span>{isEn ? 'View Biography' : 'Lihat Biografi'}</span>
                      <div className="shrink-0 w-5 h-5 rounded-full bg-stone-50 border border-stone-200 text-slate-700 flex items-center justify-center font-bold shadow-2xs group-hover:bg-sky-800 group-hover:text-white group-hover:border-sky-800 transition-all duration-300">
                        <ArrowRight className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      <LeaderBioModal
        leader={selectedLeader}
        onClose={() => setSelectedLeader(null)}
      />

    </div>
  );
};

