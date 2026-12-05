import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, Compass, Cpu, Sprout, Zap,
  ShieldCheck, GraduationCap, Sun, TreePine, Sparkles
} from 'lucide-react';
import {
  SITE_INFO as FALLBACK_SITE_INFO,
  FIVE_YEAR_ROADMAP,
  SUSTAINABILITY_MODEL
} from '../data/siteData';
import { useAppStoreData } from '../hooks/useAppStoreData';

export const ProgramPage: React.FC = () => {
  const { siteInfo } = useAppStoreData();
  const SITE_INFO = siteInfo || FALLBACK_SITE_INFO;

  return (
    <div className="space-y-16 pt-8 pb-20">
      {/* Program Showcase List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">

        {/* ---------------------------------------------------- */}
        {/* PROGRAM 01: ARTIFICIAL INTELLIGENCE & DIGITAL INNOVATION */}
        {/* ---------------------------------------------------- */}
        <article id="ai-digital" className="scroll-mt-24 border-b border-sky-100/70 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-sky-600" />
                <span>Pilar Utama I</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-700 font-semibold">AI &amp; Digital Innovation</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Artificial Intelligence &amp; Digital Innovation
                </h2>
                <p className="text-sm sm:text-base text-sky-800 font-medium">
                  Mengembangkan pemanfaatan kecerdasan buatan yang etis, inklusif, dan bertanggung jawab untuk menjawab tantangan pendidikan, pangan, dan lingkungan.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-700" />
                    AI for Public Good
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Inovasi dan penerapan kecerdasan buatan untuk kepentingan publik di sektor pendidikan, ketahanan pangan, dan pemantauan lingkungan.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
                    Responsible AI
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Riset etika, tata kelola, dan keamanan AI guna memastikan teknologi berkembang secara adil dan dapat dipertanggungjawabkan.
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Sub-Program &amp; Target Dampak:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>AI Academy: literasi AI serta pengembangan talenta digital</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>AI &amp; Sustainability Research Hub berpusat di Jakarta</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Target 300 peserta (Tahun 2) hingga 1.000 peserta kumulatif (Tahun 4)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Minimal 5 publikasi riset atau policy brief AI (Tahun 5)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 relative group">
              <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 shadow-md bg-slate-100">
                <img
                  src="/hero/hero2.png"
                  alt="Artificial Intelligence & Digital Innovation"
                  className="w-full h-[320px] sm:h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 flex items-end justify-between text-white pointer-events-none">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-sky-300">AI &amp; Inovasi Digital</p>
                    <p className="text-xs font-medium text-slate-200">AI for Public Good &amp; Academy</p>
                  </div>
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white/90">01</div>
                </div>
              </div>
            </div>

          </div>
        </article>

        {/* ---------------------------------------------------- */}
        {/* PROGRAM 02: FOOD SECURITY & SUSTAINABLE AGRICULTURE */}
        {/* ---------------------------------------------------- */}
        <article id="food-security" className="scroll-mt-24 border-b border-sky-100/70 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <div className="lg:col-span-4 order-2 lg:order-1 relative group">
              <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 shadow-md bg-slate-100">
                <img
                  src="/hero/hero3.png"
                  alt="Food Security & Sustainable Agriculture"
                  className="w-full h-[320px] sm:h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 flex items-end justify-between text-white pointer-events-none">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-sky-300">Ketahanan Pangan</p>
                    <p className="text-xs font-medium text-slate-200">Smart Farming &amp; Food Innovation</p>
                  </div>
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white/90">02</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col justify-between space-y-6">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700 flex items-center gap-2">
                <Sprout className="w-4 h-4 text-sky-600" />
                <span>Pilar Utama II</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-700 font-semibold">Food Security</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Food Security &amp; Sustainable Agriculture
                </h2>
                <p className="text-sm sm:text-base text-sky-800 font-medium">
                  Memperkuat ketahanan pangan melalui pertanian cerdas berbasis AI dan data, inovasi teknologi pangan, dan penguatan sistem pangan lokal.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-sky-700" />
                    Smart Farming
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Pertanian presisi berbasis AI dan data untuk meningkatkan produktivitas lahan serta efisiensi penggunaan air dan nutrisi.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <Sprout className="w-3.5 h-3.5 text-sky-700" />
                    Food Innovation
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Diversifikasi pangan lokal, peningkatan kualitas nutrisi, serta penerapan teknologi pascapanen tepat guna bagi petani.
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Sub-Program &amp; Capaian Terukur:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Climate-Resilient Agriculture: adaptasi pertanian terhadap iklim</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Pengembangan 3 lokasi percontohan pangan (Tahun 3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Menjangkau 500+ petani melalui program ketahanan pangan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Pemberdayaan masyarakat &amp; penguatan sistem pangan lokal</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </article>

        {/* ---------------------------------------------------- */}
        {/* PROGRAM 03: GREEN ENERGY & CLIMATE SOLUTIONS */}
        {/* ---------------------------------------------------- */}
        <article id="green-energy" className="scroll-mt-24 border-b border-sky-100/70 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700 flex items-center gap-2">
                <Zap className="w-4 h-4 text-sky-600" />
                <span>Pilar Utama III</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-700 font-semibold">Green Energy</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Green Energy &amp; Climate Solutions
                </h2>
                <p className="text-sm sm:text-base text-sky-800 font-medium">
                  Mempercepat adopsi energi hijau dan mendukung transisi energi yang adil melalui edukasi, proyek demonstrasi surya, dan kolaborasi riset.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-sky-700" />
                    Renewable Energy
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Proyek demonstrasi energi surya dan teknologi bersih berbasis komunitas untuk mendorong kemandirian energi lokal.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-sky-700" />
                    Smart Energy &amp; Green Skills
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Efisiensi dan pengelolaan energi berbasis data, disertai pelatihan keterampilan transisi energi bagi generasi muda.
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Sub-Program &amp; Target Terukur:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Demonstrasi energi hijau berbasis komunitas (Tahun 2)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Pengembangan 3 proyek demonstrasi energi hijau (Tahun 4)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Peningkatan keterampilan generasi muda di teknologi hijau</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Kolaborasi riset dan inovasi mendukung transisi energi bersih</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 relative group">
              <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 shadow-md bg-slate-100">
                <img
                  src="/hero/hero4.png"
                  alt="Green Energy & Climate Solutions"
                  className="w-full h-[320px] sm:h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 flex items-end justify-between text-white pointer-events-none">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-sky-300">Energi Hijau</p>
                    <p className="text-xs font-medium text-slate-200">Renewable, Smart &amp; Green Skills</p>
                  </div>
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white/90">03</div>
                </div>
              </div>
            </div>

          </div>
        </article>

        {/* ---------------------------------------------------- */}
        {/* PROGRAM 04: CONSERVATION, EDUCATION & SUSTAINABLE TOURISM */}
        {/* ---------------------------------------------------- */}
        <article id="conservation-tourism" className="scroll-mt-24 border-b border-sky-100/70 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <div className="lg:col-span-4 order-2 lg:order-1 relative group">
              <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 shadow-md bg-slate-100">
                <img
                  src="/hero/hero5.png"
                  alt="Conservation, Education & Sustainable Tourism"
                  className="w-full h-[320px] sm:h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 flex items-end justify-between text-white pointer-events-none">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-sky-300">Konservasi &amp; Wisata</p>
                    <p className="text-xs font-medium text-slate-200">Biodiversity, Education &amp; Tourism</p>
                  </div>
                  <div className="text-5xl sm:text-6xl font-bold tracking-tight text-white/90">04</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col justify-between space-y-6">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700 flex items-center gap-2">
                <Compass className="w-4 h-4 text-sky-600" />
                <span>Pilar Utama IV</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-700 font-semibold">Conservation, Education &amp; Tourism</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Conservation, Education &amp; Sustainable Tourism
                </h2>
                <p className="text-sm sm:text-base text-sky-800 font-medium">
                  Menyatukan pariwisata regeneratif, pendidikan keberlanjutan, dan konservasi keanekaragaman hayati berbasis sains dalam satu kerangka pembangunan.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <TreePine className="w-3.5 h-3.5 text-sky-700" />
                    Biodiversity Conservation
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Restorasi ekosistem, program adopsi mangrove, dan pemantauan konservasi keanekaragaman hayati berbasis teknologi.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-sky-700" />
                    Future Education &amp; Regenerative Tourism
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Pendidikan lingkungan, teknologi, dan keberlanjutan serta pariwisata regeneratif berbasis budaya yang menyejahterakan warga.
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Target Dampak 5 Tahun:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Inisiasi pemantauan konservasi berbasis teknologi (Tahun 2)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Inisiasi 2 destinasi pariwisata berkelanjutan (Tahun 3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Penguatan 3 kawasan mitra konservasi (Tahun 4)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Replikasi inovasi terpilih menuju Visi 2045 (Tahun 5)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </article>

        {/* ---------------------------------------------------- */}
        {/* MODEL KEBERLANJUTAN & AJAKAN KOLABORASI */}
        {/* ---------------------------------------------------- */}
        <section className="bg-gradient-to-br from-[#03203c] via-[#07325b] to-[#01aafd] text-white rounded-3xl p-8 sm:p-12 shadow-lg space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-200 block">
                Kolaborasi Menuju Visi 2045
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                Mari Berkolaborasi Menghadirkan Dampak Nyata bagi Indonesia
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                “{SITE_INFO.closingQuote}”
              </p>
              <div className="pt-2">
                <Link
                  to="/kontak"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-sky-50 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span>Ajukan Kemitraan &amp; Kolaborasi</span>
                  <ArrowRight className="w-4 h-4 text-sky-800" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-200">
                Model Keberlanjutan &amp; Reinvestasi Sosial
              </h3>
              <div className="space-y-3">
                {SUSTAINABILITY_MODEL.pillars.map((item, idx) => (
                  <div key={idx} className="border-b border-white/15 pb-2.5 last:border-b-0 last:pb-0">
                    <h4 className="text-xs font-bold text-white">{item.title}</h4>
                    <p className="text-[11px] text-white/85 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};
