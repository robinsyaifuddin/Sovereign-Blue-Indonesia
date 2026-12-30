import React, { useState } from 'react';
import { 
  ArrowUpRight, ChevronDown, Check,
  Send, Clock
} from 'lucide-react';
import { SITE_INFO as FALLBACK_SITE_INFO } from '../data/siteData';
import { useAppStoreData } from '../hooks/useAppStoreData';
import { useLanguage } from '../context/LanguageContext';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS_ID: FAQItem[] = [
  {
    id: "01",
    question: "Bagaimana cara berkolaborasi atau bermitra dengan Sovereign Blue Foundation (SBF)?",
    answer: "Kami terbuka untuk kemitraan dengan pemerintah, perguruan tinggi, lembaga penelitian, dunia usaha (hibah & CSR), serta organisasi internasional. Anda dapat mengisi formulir kontak atau mengirim proposal ke partnership@sovereignblue.org."
  },
  {
    id: "02",
    question: "Di mana kedudukan dan pusat koordinasi Sovereign Blue Foundation?",
    answer: "Sovereign Blue Foundation berkedudukan di Jakarta, Indonesia sebagai pusat koordinasi dan AI & Sustainability Research Hub, dengan jangkauan program percontohan nasional dan kemitraan internasional."
  },
  {
    id: "03",
    question: "Apa saja fokus program utama Sovereign Blue Foundation?",
    answer: "SBF berfokus pada empat pilar utama: Artificial Intelligence & Digital Innovation, Food Security & Sustainable Agriculture, Green Energy & Climate Solutions, serta Conservation, Education & Sustainable Tourism."
  },
  {
    id: "04",
    question: "Bagaimana model keberlanjutan dan pendanaan program SBF bekerja?",
    answer: "SBF mengintegrasikan diversifikasi sumber pendanaan (hibah internasional, CSR, kemitraan akademik, kontribusi wisatawan), pengembangan produk ramah lingkungan & paket wisata edukatif, serta reinvestasi sosial untuk pendidikan dan konservasi."
  },
  {
    id: "05",
    question: "Apakah tersedia program pelatihan literasi AI atau keterampilan energi hijau?",
    answer: "Ya, melalui AI Academy dan program Green Skills, SBF menyelenggarakan pelatihan literasi AI, etika teknologi, dan keterampilan transisi energi bagi pelajar, mahasiswa, dan talenta muda."
  }
];

const FAQS_EN: FAQItem[] = [
  {
    id: "01",
    question: "How can we collaborate or partner with Sovereign Blue Foundation (SBF)?",
    answer: "We welcome partnerships with governments, universities, research institutions, corporations (grants & CSR), and international organizations. You can submit the contact form or send a proposal to partnership@sovereignblue.org."
  },
  {
    id: "02",
    question: "Where is Sovereign Blue Foundation headquartered?",
    answer: "Sovereign Blue Foundation is headquartered in Jakarta, Indonesia as its coordination center and AI & Sustainability Research Hub, serving national pilot programs and international partnerships."
  },
  {
    id: "03",
    question: "What are Sovereign Blue Foundation’s core program pillars?",
    answer: "SBF focuses on four core pillars: Artificial Intelligence & Digital Innovation, Food Security & Sustainable Agriculture, Green Energy & Climate Solutions, and Conservation, Education & Sustainable Tourism."
  },
  {
    id: "04",
    question: "How does SBF’s sustainability and funding model work?",
    answer: "SBF integrates diversified funding (international grants, CSR, academic partnerships, eco-tourism contributions), eco-friendly local products and educational tourism, and social reinvestment into education and conservation."
  },
  {
    id: "05",
    question: "Are AI literacy or green energy skills training programs available?",
    answer: "Yes. Through AI Academy and Green Skills, SBF delivers AI literacy, technology ethics, and energy transition training for students, university youth, and emerging talent."
  }
];

export const ContactPage: React.FC = () => {
  const { siteInfo } = useAppStoreData();
  const { isEn } = useLanguage();
  const FAQS = isEn ? FAQS_EN : FAQS_ID;
  const SITE_INFO = siteInfo || FALLBACK_SITE_INFO;
  const [openFaq, setOpenFaq] = useState<string | null>("01");
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Kemitraan & Kolaborasi Program',
    schedule: 'Segera',
    message: ''
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const waNumber = '628874375325303';
    const lines = [
      isEn
        ? 'Hello Sovereign Blue Indonesia Team, I would like to send a message:'
        : 'Halo Tim Sovereign Blue Indonesia, saya ingin mengirimkan pesan:',
      '',
      `*${isEn ? 'Full Name' : 'Nama Lengkap'}:* ${formData.name}`,
      `*${isEn ? 'Phone/WhatsApp' : 'No. HP/WhatsApp'}:* ${formData.phone}`,
      formData.email ? `*Email:* ${formData.email}` : '',
      `*${isEn ? 'Topic' : 'Topik Kebutuhan'}:* ${formData.topic}`,
      formData.schedule ? `*${isEn ? 'Preferred Timing' : 'Waktu Respons / Jadwal'}:* ${formData.schedule}` : '',
      '',
      `*${isEn ? 'Message' : 'Pesan / Pertanyaan'}:*`,
      formData.message
    ].filter(line => line !== '');

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const toggleFaq = (id: string) => {
    setOpenFaq(prev => prev === id ? null : id);
  };

  return (
    <div className="bg-white text-stone-900 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="pt-12 sm:pt-20 pb-10 border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-sky-800 block">
                  {isEn ? 'Contact Us' : 'Hubungi Kami'}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                {isEn ? (
                  <>Let’s Collaborate <br /><span className="font-extrabold text-sky-900">With Sovereign <br />Blue Foundation</span></>
                ) : (
                  <>Mari Berkolaborasi <br /><span className="font-extrabold text-sky-900">Bersama Sovereign <br />Blue Foundation</span></>
                )}
              </h1>
            </div>
            <div className="lg:col-span-5 pb-1">
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
                {isEn
                  ? 'Open for collaboration in AI research, food security, green energy transition, conservation, education, and sustainable tourism toward Golden Indonesia 2045.'
                  : 'Terbuka untuk kolaborasi riset AI, ketahanan pangan, transisi energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan menuju Visi Indonesia Emas 2045.'}
              </p>
            </div>
          </div>

          {/* Panoramic Campus Hero Visual */}
          <div className="mt-10 sm:mt-12 rounded-xl sm:rounded-2xl overflow-hidden aspect-[21/9] sm:aspect-[24/9] relative bg-stone-200 border border-stone-300/70 shadow-sm">
            <img 
              src="/gambar/hero1.webp" 
              alt="Sovereign Blue Foundation" 
              className="w-full h-full object-cover contrast-[1.02] hover:scale-[1.01] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-stone-900/10 pointer-events-none" />
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3 py-1.5 rounded bg-stone-900/80 backdrop-blur-sm text-stone-100 text-[11px] ">
              Sovereign Blue Foundation &bull; Jakarta, Indonesia
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SPLIT: CONTACT INFO + FORM */}
      <section className="py-16 sm:py-24 border-b border-stone-200/80 bg-stone-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Side: Contact Information Cards */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-stone-900">
                    {isEn ? 'Official Contacts' : 'Kontak Resmi'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 font-light">
                  {SITE_INFO.foundation} &bull; Indonesia
                </p>
              </div>

              {/* Boxed cards with blue accents */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-stone-200/90 shadow-2xs space-y-1.5 hover:border-sky-300 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">
                    Email
                  </span>
                  <a 
                    href={`mailto:${SITE_INFO.contacts.email}`} 
                    className="text-xs sm:text-sm font-medium text-stone-900 hover:text-sky-700 transition-colors block break-words"
                  >
                    {SITE_INFO.contacts.email}
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200/90 shadow-2xs space-y-1.5 hover:border-sky-300 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">
                    {isEn ? 'Phone & WhatsApp' : 'Telepon & WhatsApp'}
                  </span>
                  <a 
                    href="https://wa.me/628874375325303" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-medium text-stone-900 hover:text-sky-700 transition-colors block"
                  >
                    {SITE_INFO.contacts.phone}
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200/90 shadow-2xs space-y-1.5 sm:col-span-2 hover:border-sky-300 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">
                    {isEn ? 'Headquarters & Secretariat' : 'Kedudukan & Sekretariat'}
                  </span>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {isEn ? 'Central Secretariat of Sovereign Blue Foundation (SBF), Jakarta, Indonesia' : SITE_INFO.address.full}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200/90 shadow-2xs space-y-1.5 sm:col-span-2 hover:border-sky-300 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">
                    {isEn ? 'Office Hours' : 'Jam Pelayanan'}
                  </span>
                  <p className="text-xs text-stone-700 flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                    <span>{isEn ? 'Monday – Friday: 09:00 – 17:00 WIB (GMT+7)' : SITE_INFO.contacts.operationalHours}</span>
                  </p>
                </div>
              </div>

              {/* Social Link & Maps Shortcut */}
              <div className="flex flex-wrap items-center gap-3 text-xs pt-2">
                <a 
                  href={SITE_INFO.contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:text-sky-800 hover:border-sky-300 transition-colors shadow-2xs"
                >
                  <span>Instagram {SITE_INFO.contacts.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-sky-700" />
                </a>

                <a 
                  href={SITE_INFO.contacts.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:text-sky-800 hover:border-sky-300 transition-colors shadow-2xs"
                >
                  <span>{isEn ? 'Open in Google Maps' : 'Buka di Google Maps'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-sky-700" />
                </a>
              </div>
            </div>

            {/* Right Side: Form Card with Boxed Inputs */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
                {sent ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-800 mx-auto flex items-center justify-center">
                      <Check className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <h3 className="text-xl font-semibold text-stone-900">
                      {isEn ? 'Message Sent Successfully' : 'Pesan Berhasil Terkirim'}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                      {isEn ? (
                        <>Thank you, <strong>{formData.name}</strong>. Our secretariat team will review your message and respond via WhatsApp or phone within 24 hours.</>
                      ) : (
                        <>Terima kasih, <strong>{formData.name}</strong>. Tim sekretariat Sovereign Blue akan segera meninjau pesan Anda dan merespons via WhatsApp atau telepon dalam kurun waktu 1x24 jam.</>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 hover:text-sky-950 underline underline-offset-4"
                    >
                      {isEn ? 'Send another message' : 'Kirim pesan lain'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSendMessage} className="space-y-5">
                    
                    {/* Row 1: Nama & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                          {isEn ? 'Full Name *' : 'Nama Lengkap *'}
                        </label>
                        <input 
                          type="text"
                          required
                          placeholder={isEn ? 'e.g. Jane Doe' : 'Contoh: Budi Santoso'}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-sky-600 focus:bg-white focus:ring-2 focus:ring-sky-600/10 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                          Email
                        </label>
                        <input 
                          type="email"
                          placeholder={isEn ? 'name@email.com (optional)' : 'nama@email.com (opsional)'}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-sky-600 focus:bg-white focus:ring-2 focus:ring-sky-600/10 transition-all"
                        />
                      </div>
                    </div>

                    {/* Row 2: WhatsApp & Topik */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                          {isEn ? 'WhatsApp / Phone Number *' : 'No. WhatsApp / HP *'}
                        </label>
                        <input 
                          type="tel"
                          required
                          placeholder={isEn ? '+62 8xxxxxxxxxx' : '08xxxxxxxxxx'}
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-sky-600 focus:bg-white focus:ring-2 focus:ring-sky-600/10 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                          {isEn ? 'Inquiry Topic' : 'Topik Kebutuhan'}
                        </label>
                        <select
                          value={formData.topic}
                          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-sky-600 focus:bg-white focus:ring-2 focus:ring-sky-600/10 transition-all cursor-pointer"
                        >
                          <option value="Kemitraan & Kolaborasi Program">{isEn ? 'Partnerships & Program Collaboration' : 'Kemitraan & Kolaborasi Program'}</option>
                          <option value="Riset AI & AI Academy">{isEn ? 'AI Research & AI Academy' : 'Riset AI & AI Academy'}</option>
                          <option value="Ketahanan Pangan & Smart Farming">{isEn ? 'Food Security & Smart Farming' : 'Ketahanan Pangan & Smart Farming'}</option>
                          <option value="Transisi Energi Hijau & Green Skills">{isEn ? 'Green Energy Transition & Green Skills' : 'Transisi Energi Hijau & Green Skills'}</option>
                          <option value="Konservasi, Adopsi Mangrove & Pariwisata">{isEn ? 'Conservation, Mangrove Adoption & Tourism' : 'Konservasi, Adopsi Mangrove & Pariwisata'}</option>
                          <option value="Hibah, CSR & Kemitraan Akademik">{isEn ? 'Grants, CSR & Academic Partnerships' : 'Hibah, CSR & Kemitraan Akademik'}</option>
                          <option value="Pertanyaan Umum">{isEn ? 'General Inquiry' : 'Pertanyaan Umum'}</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Rencana Kunjungan / Timeline */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                        {isEn ? 'Preferred Response Time / Schedule' : 'Waktu Respons / Jadwal Kunjungan yang Diharapkan'}
                      </label>
                      <input 
                        type="text"
                        placeholder={isEn ? 'e.g. This week / Next month / As soon as possible' : 'Contoh: Akhir pekan ini / Bulan depan / Segera'}
                        value={formData.schedule}
                        onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-sky-600 focus:bg-white focus:ring-2 focus:ring-sky-600/10 transition-all"
                      />
                    </div>

                    {/* Row 4: Pesan / Keterangan */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                        {isEn ? 'Write Your Message / Question *' : 'Tuliskan Pesan / Pertanyaan *'}
                      </label>
                      <textarea 
                        required
                        rows={4}
                        placeholder={isEn ? 'Briefly describe your inquiry or collaboration idea...' : 'Jelaskan secara singkat kebutuhan atau pertanyaan Anda...'}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 bg-stone-50 border border-stone-200 rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-sky-600 focus:bg-white focus:ring-2 focus:ring-sky-600/10 transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-aurora-btn text-white font-bold text-xs uppercase tracking-wider px-7 py-3 rounded-full shadow-sm hover:shadow transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                      >
                        <span>{isEn ? 'Send Message' : 'Kirim Pesan'}</span>
                        <Send className="w-3.5 h-3.5 text-white/90" />
                      </button>
                    </div>

                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. EDITORIAL ACCORDION FAQ SECTION */}
      <section className="py-16 sm:py-24 border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* FAQ Title */}
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-baseline gap-2">
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-stone-900">
                  FAQ
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 font-light max-w-xs">
                {isEn
                  ? 'Frequently asked questions about program partnerships, funding, and sustainability initiatives.'
                  : 'Pertanyaan yang paling sering diajukan seputar kemitraan program, donasi, dan inisiatif kemaritiman.'}
              </p>
            </div>

            {/* FAQ Accordion List */}
            <div className="lg:col-span-8 divide-y divide-stone-200 border-t border-b border-stone-200">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className="py-5 sm:py-6 transition-colors">
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span className="text-xs text-stone-700 pt-0.5 select-none">
                          {faq.id}
                        </span>
                        <span className="text-sm sm:text-base font-normal text-stone-900 group-hover:text-stone-600 transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <span className="text-stone-700 group-hover:text-stone-700 transition-transform duration-200 shrink-0 pt-0.5">
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pl-8 sm:pl-12 pr-4 pt-3 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 4. MAP SECTION (CLEAN & INTEGRATED) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-stone-200">
            <div>
              <span className="text-[11px] tracking-widest uppercase text-stone-700 block mb-1">
                {isEn ? 'Location' : 'Lokasi'}
              </span>
              <h3 className="text-2xl font-light text-stone-900">
                {isEn ? 'Sovereign Blue Foundation Location Map' : 'Peta Lokasi Sovereign Blue Foundation'}
              </h3>
            </div>
            <a
              href={SITE_INFO.contacts.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-stone-700 hover:text-stone-950 underline underline-offset-4"
            >
              <span>Petunjuk Arah Lengkap di Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-xl overflow-hidden border border-stone-300/80 h-[380px] sm:h-[440px] w-full bg-stone-200">
            <iframe
              title={isEn ? 'Sovereign Blue Foundation Jakarta Location Map' : 'Peta Lokasi Sovereign Blue Foundation Jakarta'}
              src={`https://maps.google.com/maps?q=Jakarta,Indonesia&t=&z=12&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  );
};


