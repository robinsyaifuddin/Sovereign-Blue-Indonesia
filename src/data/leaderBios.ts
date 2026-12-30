import type { LeaderProfile } from '../components/LeaderBioModal';
import type { Language } from '../context/LanguageContext';

export const DEWAN_PEMBINA_PROFILES: LeaderProfile[] = [
  {
    name: 'drg. Yulita Dora',
    role: 'Ketua Dewan Pembina',
    group: 'Dewan Pembina',
    image: '/Pengurus/dora.webp',
    shortDesc:
      'Mengarahkan kebijakan strategis, visi kedaulatan maritim, dan tata nilai keberlanjutan yayasan.',
    bio: [
      'drg. Yulita Dora menjabat sebagai Ketua Dewan Pembina Sovereign Blue Foundation (SBF), memimpin arah kebijakan strategis, tata nilai kelembagaan, serta visi jangka panjang yayasan menuju Indonesia Emas 2045.',
      'Dengan kepemimpinan yang menekankan integritas, keberpihakan pada masyarakat, dan keberlanjutan lintas generasi, beliau mengawal agar setiap inisiatif SBF—mulai dari kecerdasan buatan (AI), ketahanan pangan, energi hijau, konservasi, pendidikan, hingga pariwisata berkelanjutan—memberikan dampak nyata yang terukur bagi bangsa.',
    ],
    focusAreas: ['Kebijakan Strategis', 'Tata Nilai Yayasan', 'Visi 2045', 'Dampak Sosial'],
    responsibilities: [
      'Menetapkan arah kebijakan strategis dan keputusan tertinggi di tingkat Dewan Pembina.',
      'Mengawal keselarasan seluruh program SBF dengan visi, misi, dan mandat keberlanjutan yayasan.',
      'Membina sinergi kepemimpinan antara Dewan Pembina, Dewan Pengawas, dan Dewan Eksekutif.',
    ],
  },
  {
    name: 'Brigjen TNI (Purn) Simon Petrus Kamlasi',
    role: 'Anggota Dewan Pembina',
    group: 'Dewan Pembina',
    image: '/Pengurus/simon.webp',
    shortDesc:
      'Ketahanan kawasan maritim, teritorial kepulauan, dan kedaulatan pesisir nusantara.',
    bio: [
      'Brigjen TNI (Purn) Simon Petrus Kamlasi merupakan Anggota Dewan Pembina Sovereign Blue Foundation (SBF) yang membawa perspektif strategis mengenai ketahanan nasional, kedaulatan wilayah kepulauan, serta penguatan kapasitas masyarakat pesisir dan daerah.',
      'Peran beliau memperkuat fondasi SBF dalam menjembatani kolaborasi lintas sektor yang melibatkan pemangku kepentingan nasional, daerah, dan komunitas lokal agar program ketahanan pangan, energi hijau, dan konservasi berjalan tangguh di berbagai kondisi geografis Indonesia.',
    ],
    focusAreas: ['Ketahanan Nasional', 'Kedaulatan Kepulauan', 'Kolaborasi Lintas Sektor'],
    responsibilities: [
      'Memberikan arahan strategis terkait ketahanan kawasan maritim dan pembangunan wilayah kepulauan.',
      'Mendukung penguatan jaringan kolaborasi antara yayasan, pemerintah, dan pemangku kepentingan nasional.',
      'Mengawal aspek keberlanjutan dan ketangguhan sosial pada implementasi program di masyarakat.',
    ],
  },
  {
    name: 'Nurwahid Dimas Saputro, S.T, M.Eng.',
    role: 'Anggota Dewan Pembina',
    group: 'Dewan Pembina',
    image: '/Pengurus/dimas.webp',
    shortDesc:
      'Inovasi rekayasa teknologi kelautan, tata kelola keberlanjutan, dan riset terapan.',
    bio: [
      'Nurwahid Dimas Saputro, S.T, M.Eng. mengemban amanah di Dewan Pembina sekaligus berperan sebagai Direktur Program & Pengembangan Sovereign Blue Foundation (SBF). Dengan latar belakang teknik dan rekayasa, beliau berfokus pada pengembangan inovasi teknologi terapan yang menjawab tantangan nyata di lapangan.',
      'Di SBF, beliau mengarahkan perancangan program berbasis riset di bidang kecerdasan buatan (AI), teknologi pertanian cerdas, transisi energi hijau, serta tata kelola keberlanjutan agar setiap inisiatif bersifat berbasis bukti, terukur, dan dapat direplikasi.',
    ],
    focusAreas: ['Rekayasa Teknologi', 'AI & Inovasi', 'Riset Terapan', 'Pengembangan Program'],
    responsibilities: [
      'Merumuskan arsitektur program berbasis riset, data, dan rekayasa teknologi berkelanjutan.',
      'Mengawal integrasi inovasi AI, energi hijau, dan sistem pangan cerdas dalam portofolio SBF.',
      'Memastikan standar kelayakan teknis, skalabilitas, dan dampak terukur pada setiap program.',
    ],
  },
];

export const DEWAN_PEMBINA_PROFILES_EN: LeaderProfile[] = [
  {
    name: 'drg. Yulita Dora',
    role: 'Chair of the Board of Trustees',
    group: 'Board of Trustees' as LeaderProfile['group'],
    image: '/Pengurus/dora.webp',
    shortDesc:
      'Guiding strategic policy, maritime sovereignty vision, and the foundation’s sustainability values.',
    bio: [
      'drg. Yulita Dora serves as Chair of the Board of Trustees at Sovereign Blue Foundation (SBF), steering strategic policy direction, institutional values, and the foundation’s long-term vision toward Golden Indonesia 2045.',
      'With leadership grounded in integrity, community empowerment, and intergenerational sustainability, she ensures that every SBF initiative—across artificial intelligence (AI), food security, green energy, conservation, education, and sustainable tourism—delivers measurable, lasting impact.',
    ],
    focusAreas: ['Strategic Policy', 'Foundation Values', 'Vision 2045', 'Social Impact'],
    responsibilities: [
      'Setting strategic policy direction and highest-level governance decisions at the Board of Trustees.',
      'Ensuring alignment of all SBF programs with the foundation’s vision, mission, and sustainability mandate.',
      'Fostering leadership synergy across the Board of Trustees, Supervisory Board, and Executive Board.',
    ],
  },
  {
    name: 'Brigjen TNI (Purn) Simon Petrus Kamlasi',
    role: 'Member of the Board of Trustees',
    group: 'Board of Trustees' as LeaderProfile['group'],
    image: '/Pengurus/simon.webp',
    shortDesc:
      'Maritime resilience, archipelagic territorial stewardship, and coastal sovereignty.',
    bio: [
      'Brigjen TNI (Purn) Simon Petrus Kamlasi serves on the Board of Trustees of Sovereign Blue Foundation (SBF), bringing strategic insight into national resilience, archipelagic sovereignty, and capacity building for coastal and regional communities.',
      'His stewardship strengthens SBF’s ability to bridge cross-sector partnerships among national institutions, regional governments, and local communities so that food security, green energy, and conservation initiatives remain resilient across Indonesia’s diverse geography.',
    ],
    focusAreas: ['National Resilience', 'Archipelagic Sovereignty', 'Cross-Sector Collaboration'],
    responsibilities: [
      'Providing strategic guidance on maritime regional resilience and archipelagic development.',
      'Strengthening collaborative networks among the foundation, government, and national stakeholders.',
      'Safeguarding social resilience and long-term sustainability across community programs.',
    ],
  },
  {
    name: 'Nurwahid Dimas Saputro, S.T, M.Eng.',
    role: 'Member of the Board of Trustees',
    group: 'Board of Trustees' as LeaderProfile['group'],
    image: '/Pengurus/dimas.webp',
    shortDesc:
      'Applied engineering innovation, sustainability governance, and technology-driven research.',
    bio: [
      'Nurwahid Dimas Saputro, S.T, M.Eng. serves on the Board of Trustees while also leading as Director of Programs & Development at Sovereign Blue Foundation (SBF). With a strong engineering background, he focuses on applied technological innovations that solve real-world challenges.',
      'At SBF, he guides research-based program design in artificial intelligence (AI), smart farming technology, green energy transition, and sustainability governance so every initiative is evidence-based, measurable, and replicable.',
    ],
    focusAreas: ['Engineering Innovation', 'AI & Technology', 'Applied Research', 'Program Design'],
    responsibilities: [
      'Formulating program architecture grounded in research, data, and sustainable engineering.',
      'Overseeing the integration of AI, green energy, and smart food systems across SBF’s portfolio.',
      'Ensuring technical feasibility, scalability, and measurable impact across all programs.',
    ],
  },
];

export const DEWAN_PENGAWAS_PROFILE: LeaderProfile = {
  name: 'Kolonel (Purn) Muhammad Ihsan, M.Sc (Lemhanas)',
  role: 'Ketua Dewan Pengawas',
  group: 'Dewan Pengawas',
  image: '/Pengurus/ihsan.webp',
  shortDesc:
    'Memastikan akuntabilitas institusi, integritas operasional, dan kepatuhan tata kelola yayasan secara berkesinambungan.',
  bio: [
    'Kolonel (Purn) Muhammad Ihsan, M.Sc (Lemhanas) menjabat sebagai Ketua Dewan Pengawas Sovereign Blue Foundation (SBF). Berbekal pengalaman kepemimpinan strategis dan wawasan ketahanan nasional, beliau memegang peran kunci dalam menjaga integritas, transparansi, dan akuntabilitas tata kelola yayasan.',
    'Melalui fungsi pengawasan independen dan berkelanjutan, beliau memastikan seluruh aktivitas kelembagaan, pengelolaan sumber daya, serta kemitraan strategis SBF berjalan sesuai prinsip tata kelola organisasi nirlaba yang baik (good governance).',
  ],
  focusAreas: ['Tata Kelola Yayasan', 'Akuntabilitas', 'Integritas Institusi', 'Kepatuhan'],
  responsibilities: [
    'Mengawasi pelaksanaan kebijakan, program kerja, dan kepatuhan hukum di lingkungan yayasan.',
    'Mengevaluasi transparansi operasional serta akuntabilitas pengelolaan dana dan aset SBF.',
    'Memberikan rekomendasi perbaikan tata kelola secara objektif kepada Pengurus dan Dewan Pembina.',
  ],
};

export const DEWAN_PENGAWAS_PROFILE_EN: LeaderProfile = {
  name: 'Kolonel (Purn) Muhammad Ihsan, M.Sc (Lemhanas)',
  role: 'Chair of the Supervisory Board',
  group: 'Supervisory Board' as LeaderProfile['group'],
  image: '/Pengurus/ihsan.webp',
  shortDesc:
    'Ensuring institutional accountability, operational integrity, and continuous governance compliance.',
  bio: [
    'Kolonel (Purn) Muhammad Ihsan, M.Sc (Lemhanas) serves as Chair of the Supervisory Board at Sovereign Blue Foundation (SBF). Drawing on strategic leadership experience and national resilience expertise, he safeguards the foundation’s integrity, transparency, and governance accountability.',
    'Through independent and continuous oversight, he ensures that all institutional activities, resource management, and strategic partnerships uphold the highest principles of nonprofit good governance.',
  ],
  focusAreas: ['Governance', 'Accountability', 'Institutional Integrity', 'Compliance'],
  responsibilities: [
    'Overseeing policy implementation, work programs, and legal compliance across the foundation.',
    'Evaluating operational transparency and financial accountability of SBF funds and assets.',
    'Providing objective governance recommendations to the Executive Board and Board of Trustees.',
  ],
};

const PENGURUS_BIO_BY_KEY: Record<string, Omit<LeaderProfile, 'name' | 'role' | 'group' | 'image'>> = {
  nanda: {
    shortDesc: 'Memimpin eksekusi visi, operasional strategis, dan sinergi seluruh direktorat SBF.',
    bio: [
      'Nanda Vesti Naliu, S.M. adalah Direktur Eksekutif & Ketua Sovereign Blue Foundation (SBF) yang memimpin operasional harian, koordinasi lintas direktorat, serta eksekusi agenda strategis yayasan.',
      'Berlandaskan prinsip manajemen modern dan kolaborasi inklusif, beliau mengawal transformasi gagasan riset menjadi program konkret di bidang AI, ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan.',
    ],
    focusAreas: ['Kepemimpinan Eksekutif', 'Strategi Organisasi', 'Manajemen Program'],
    responsibilities: [
      'Memimpin pelaksanaan program kerja harian dan mengoordinasikan seluruh direktur SBF.',
      'Mewakili yayasan dalam forum strategis, kemitraan nasional, dan kolaborasi lintas sektor.',
      'Memastikan ketercapaian target kinerja dan keberlanjutan dampak yayasan menuju Visi 2045.',
    ],
  },
  robin: {
    shortDesc: 'Mengelola komunikasi strategis, publikasi, citra publik, dan kesekretariatan yayasan.',
    bio: [
      'Robin Syaifuddin menjabat sebagai Direktur Komunikasi & Sekretaris Sovereign Blue Foundation (SBF), bertanggung jawab atas strategi komunikasi publik, pengembangan platform digital, dokumentasi kegiatan, serta tata kelola administrasi kesekretariatan.',
      'Beliau berperan memastikan narasi, riset, dan dampak program SBF tersampaikan secara jelas, kredibel, dan mudah diakses oleh masyarakat luas, mitra, serta pemangku kepentingan nasional maupun internasional.',
    ],
    focusAreas: ['Komunikasi Strategis', 'Media & Digital', 'Kesekretariatan'],
    responsibilities: [
      'Merancang strategi komunikasi publik, publikasi berita, dan kehadiran digital yayasan.',
      'Mengelola dokumentasi kelembagaan, korespondensi resmi, dan administrasi kesekretariatan.',
      'Menjaga konsistensi identitas merek dan keterbukaan informasi Sovereign Blue Foundation.',
    ],
  },
  ages: {
    shortDesc: 'Mengelola operasional harian, perencanaan anggaran, dan akuntabilitas keuangan yayasan.',
    bio: [
      'Ages Marsela menjabat sebagai Direktur Operasional & Bendahara Sovereign Blue Foundation (SBF), memimpin tata kelola operasional serta pengelolaan keuangan yang tertib, transparan, dan akuntabel.',
      'Perannya memastikan kelancaran sumber daya operasional dan kesiapan dukungan finansial sehingga seluruh program riset, edukasi, dan pemberdayaan komunitas dapat berjalan tepat sasaran dan berkelanjutan.',
    ],
    focusAreas: ['Manajemen Operasional', 'Tata Kelola Keuangan', 'Transparansi Anggaran'],
    responsibilities: [
      'Mengelola perencanaan anggaran, arus kas, dan pelaporan keuangan yayasan secara akuntabel.',
      'Mengkoordinasikan dukungan operasional harian agar pelaksanaan program berjalan efektif.',
      'Mendukung kepatuhan administrasi keuangan dalam kemitraan, hibah, dan program CSR.',
    ],
  },
  dimas: {
    shortDesc: 'Merancang inovasi program berbasis riset, teknologi AI, dan pembangunan berkelanjutan.',
    bio: [
      'Nurwahid Dimas Saputro, S.T, M.Eng. menjabat sebagai Direktur Program & Pengembangan sekaligus Anggota Dewan Pembina Sovereign Blue Foundation (SBF). Dengan latar belakang rekayasa dan teknik, beliau berfokus menjembatani riset teknologi dengan solusi nyata di masyarakat.',
      'Beliau memimpin perancangan inisiatif lintas sektor—mulai dari literasi AI, smart farming, transisi energi hijau, hingga pemantauan konservasi—dengan pendekatan berbasis bukti dan terukur.',
    ],
    focusAreas: ['Pengembangan Program', 'Rekayasa Teknologi', 'AI & Keberlanjutan'],
    responsibilities: [
      'Menyusun desain, indikator capaian, dan peta jalan pengembangan program strategis SBF.',
      'Mengintegrasikan teknologi AI dan inovasi rekayasa tepat guna ke dalam proyek komunitas.',
      'Mendorong kolaborasi teknis bersama akademisi, peneliti, dan mitra industri.',
    ],
  },
  brayen: {
    shortDesc: 'Membangun kemitraan strategis nasional, global, dan jejaring kolaborasi multipihak.',
    bio: [
      'Brayen Ariel, S.TP menjabat sebagai Direktur Kemitraan & Hubungan Internasional Sovereign Blue Foundation (SBF), berfokus memperluas jejaring kerja sama lintas sektor di tingkat nasional maupun global.',
      'Melalui diplomasi kemitraan yang konstruktif, beliau menghubungkan SBF dengan pemerintah, perguruan tinggi, dunia usaha, lembaga donor, dan organisasi internasional untuk mempercepat replikasi solusi berkelanjutan dari Indonesia.',
    ],
    focusAreas: ['Kemitraan Strategis', 'Hubungan Internasional', 'Kolaborasi Multipihak'],
    responsibilities: [
      'Menginisiasi dan mengelola kemitraan dengan institusi nasional maupun internasional.',
      'Mengembangkan peluang kolaborasi pendanaan, CSR, dan pertukaran pengetahuan lintas negara.',
      'Memperluas partisipasi SBF dalam jejaring inovasi dan pembangunan berkelanjutan global.',
    ],
  },
  mutiara: {
    shortDesc: 'Memimpin riset kebijakan, monitoring capaian program, dan evaluasi dampak sosial.',
    bio: [
      'Mutiara Ayumi menjabat sebagai Direktur Riset, Monitoring dan Evaluasi Sovereign Blue Foundation (SBF), memastikan seluruh inisiatif yayasan berdiri di atas landasan riset yang kuat serta menghasilkan dampak yang dapat diukur.',
      'Beliau mengawal pengumpulan data, analisis kebijakan, dan kerangka evaluasi dampak agar setiap program SBF terus berkembang, adaptif, dan relevan terhadap tantangan sosial maupun lingkungan.',
    ],
    focusAreas: ['Riset & Data', 'Monitoring & Evaluasi', 'Pengukuran Dampak'],
    responsibilities: [
      'Menyusun metodologi riset, indikator kinerja, dan kerangka monitoring serta evaluasi program.',
      'Menganalisis capaian program dan menyusun laporan dampak berbasis bukti bagi pemangku kepentingan.',
      'Memberikan masukan strategis berbasis data untuk penyempurnaan dan replikasi inisiatif SBF.',
    ],
  },
};

const PENGURUS_BIO_BY_KEY_EN: Record<
  string,
  { role: string; shortDesc: string; bio: string[]; focusAreas: string[]; responsibilities: string[] }
> = {
  nanda: {
    role: 'Executive Director & Chair',
    shortDesc: 'Leading vision execution, strategic operations, and synergy across all SBF directorates.',
    bio: [
      'Nanda Vesti Naliu, S.M. serves as Executive Director & Chair of Sovereign Blue Foundation (SBF), overseeing daily operations, cross-directorate coordination, and execution of the foundation’s strategic agenda.',
      'Guided by modern management principles and inclusive collaboration, she translates research ideas into concrete programs in AI, food security, green energy, conservation, education, and sustainable tourism.',
    ],
    focusAreas: ['Executive Leadership', 'Organizational Strategy', 'Program Management'],
    responsibilities: [
      'Leading day-to-day program execution and coordinating all SBF directors.',
      'Representing the foundation in strategic forums, national partnerships, and cross-sector initiatives.',
      'Ensuring performance targets and sustainable impact toward Vision 2045.',
    ],
  },
  robin: {
    role: 'Director of Communications & Secretary',
    shortDesc: 'Managing strategic communications, publications, public presence, and corporate secretariat.',
    bio: [
      'Robin Syaifuddin serves as Director of Communications & Secretary of Sovereign Blue Foundation (SBF), responsible for public communications strategy, digital platforms, activity documentation, and secretariat administration.',
      'He ensures SBF’s narrative, research, and program impact are communicated clearly, credibly, and accessibly to the public, partners, and national and international stakeholders.',
    ],
    focusAreas: ['Strategic Communications', 'Media & Digital', 'Secretariat'],
    responsibilities: [
      'Designing public communications strategy, news publications, and digital presence.',
      'Managing institutional documentation, official correspondence, and secretariat governance.',
      'Maintaining brand consistency and transparent public information for Sovereign Blue Foundation.',
    ],
  },
  ages: {
    role: 'Director of Operations & Treasurer',
    shortDesc: 'Overseeing daily operations, budget planning, and financial accountability.',
    bio: [
      'Ages Marsela serves as Director of Operations & Treasurer at Sovereign Blue Foundation (SBF), leading operational management and disciplined, transparent, and accountable financial stewardship.',
      'Her role ensures smooth operational resources and reliable financial support so that research, education, and community empowerment programs remain effective and sustainable.',
    ],
    focusAreas: ['Operations Management', 'Financial Governance', 'Budget Transparency'],
    responsibilities: [
      'Managing budget planning, cash flow, and accountable financial reporting.',
      'Coordinating daily operational support for effective program delivery.',
      'Ensuring financial compliance across partnerships, grants, and CSR initiatives.',
    ],
  },
  dimas: {
    role: 'Director of Programs & Development',
    shortDesc: 'Designing research-based program innovations, AI technology, and sustainable development.',
    bio: [
      'Nurwahid Dimas Saputro, S.T, M.Eng. serves as Director of Programs & Development and Member of the Board of Trustees at Sovereign Blue Foundation (SBF). With an engineering background, he bridges technological research with practical community solutions.',
      'He leads cross-sector initiatives—from AI literacy and smart farming to green energy transition and conservation monitoring—anchored in evidence and measurable outcomes.',
    ],
    focusAreas: ['Program Development', 'Engineering', 'AI & Sustainability'],
    responsibilities: [
      'Designing strategic program frameworks, KPIs, and development roadmaps.',
      'Integrating AI and appropriate engineering solutions into community projects.',
      'Driving technical collaboration with academics, researchers, and industry partners.',
    ],
  },
  brayen: {
    role: 'Director of Partnerships & International Relations',
    shortDesc: 'Building national and global strategic partnerships and multi-stakeholder networks.',
    bio: [
      'Brayen Ariel, S.TP serves as Director of Partnerships & International Relations at Sovereign Blue Foundation (SBF), expanding cross-sector collaboration networks nationally and globally.',
      'Through constructive partnership diplomacy, he connects SBF with governments, universities, businesses, donors, and international organizations to accelerate the replication of sustainable solutions from Indonesia.',
    ],
    focusAreas: ['Strategic Partnerships', 'International Relations', 'Multi-Stakeholder Collaboration'],
    responsibilities: [
      'Initiating and managing partnerships with national and international institutions.',
      'Developing funding, CSR, and cross-border knowledge exchange opportunities.',
      'Expanding SBF’s participation in global innovation and sustainability networks.',
    ],
  },
  mutiara: {
    role: 'Director of Research, Monitoring & Evaluation',
    shortDesc: 'Leading policy research, program monitoring, and social impact evaluation.',
    bio: [
      'Mutiara Ayumi serves as Director of Research, Monitoring & Evaluation at Sovereign Blue Foundation (SBF), ensuring all foundation initiatives rest on rigorous research and deliver measurable impact.',
      'She oversees data collection, policy analysis, and impact evaluation frameworks so every SBF program continues to evolve, adapt, and address real social and environmental challenges.',
    ],
    focusAreas: ['Research & Data', 'Monitoring & Evaluation', 'Impact Measurement'],
    responsibilities: [
      'Establishing research methodology, performance indicators, and M&E frameworks.',
      'Analyzing program outcomes and producing evidence-based impact reports for stakeholders.',
      'Providing data-driven recommendations to refine and scale SBF initiatives.',
    ],
  },
};

export function getDewanPembinaProfiles(lang: Language): LeaderProfile[] {
  return lang === 'en' ? DEWAN_PEMBINA_PROFILES_EN : DEWAN_PEMBINA_PROFILES;
}

export function getDewanPengawasProfile(lang: Language): LeaderProfile {
  return lang === 'en' ? DEWAN_PENGAWAS_PROFILE_EN : DEWAN_PENGAWAS_PROFILE;
}

export function resolvePengurusBio(
  item: { name: string; role: string; image?: string; desc?: string },
  resolvedPhoto: string,
  lang: Language = 'id'
): LeaderProfile {
  const lower = item.name.toLowerCase();

  if (lang === 'en') {
    const matchedKey = Object.keys(PENGURUS_BIO_BY_KEY_EN).find((k) => lower.includes(k));
    const found = matchedKey ? PENGURUS_BIO_BY_KEY_EN[matchedKey] : null;
    if (found) {
      return {
        name: item.name,
        role: found.role,
        group: 'Executive Board' as LeaderProfile['group'],
        image: resolvedPhoto,
        shortDesc: found.shortDesc,
        bio: found.bio,
        focusAreas: found.focusAreas,
        responsibilities: found.responsibilities,
      };
    }

    return {
      name: item.name,
      role: item.role,
      group: 'Executive Board' as LeaderProfile['group'],
      image: resolvedPhoto,
      shortDesc: item.desc || `Part of Sovereign Blue Foundation’s executive leadership team.`,
      bio: [
        `${item.name} is part of the Executive Board of Sovereign Blue Foundation (SBF), serving as ${item.role}.`,
        'Through cross-sector collaboration and accountable governance, they support SBF initiatives in artificial intelligence (AI), food security, green energy, conservation, education, and sustainable tourism toward Golden Indonesia 2045.',
      ],
      focusAreas: ['SBF Leadership', 'Collaboration', 'Sustainability'],
      responsibilities: [
        `Fulfilling strategic responsibilities as ${item.role}.`,
        'Supporting cross-directorate coordination and foundation partnerships.',
      ],
    };
  }

  const matchedKey = Object.keys(PENGURUS_BIO_BY_KEY).find((k) => lower.includes(k));
  const found = matchedKey ? PENGURUS_BIO_BY_KEY[matchedKey] : null;

  if (found) {
    return {
      name: item.name,
      role: item.role,
      group: 'Dewan Eksekutif',
      image: resolvedPhoto,
      shortDesc: item.desc || found.shortDesc,
      bio: found.bio,
      focusAreas: found.focusAreas,
      responsibilities: found.responsibilities,
    };
  }

  return {
    name: item.name,
    role: item.role,
    group: 'Dewan Eksekutif',
    image: resolvedPhoto,
    shortDesc: item.desc || `Bagian dari jajaran kepemimpinan dan pengurus ${item.role} Sovereign Blue Foundation.`,
    bio: [
      item.desc ||
        `${item.name} merupakan bagian dari jajaran Pengurus / Dewan Eksekutif Sovereign Blue Foundation (SBF) yang menjalankan peran sebagai ${item.role}.`,
      'Melalui kolaborasi lintas sektor dan tata kelola yang akuntabel, beliau turut mendukung pelaksanaan program SBF di bidang kecerdasan buatan (AI), ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan menuju Indonesia Emas 2045.',
    ],
    focusAreas: ['Kepemimpinan SBF', 'Kolaborasi', 'Keberlanjutan'],
    responsibilities: [
      `Menjalankan tugas dan tanggung jawab strategis sebagai ${item.role}.`,
      'Mendukung koordinasi lintas direktorat dan kemitraan yayasan.',
    ],
  };
}
