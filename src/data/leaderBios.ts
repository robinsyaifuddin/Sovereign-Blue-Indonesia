import type { LeaderProfile } from '../components/LeaderBioModal';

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

export const PENGURUS_BIO_BY_KEY: Record<string, Omit<LeaderProfile, 'name' | 'role' | 'group' | 'image'>> = {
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

export function resolvePengurusBio(
  item: { name: string; role: string; image?: string; desc?: string },
  resolvedPhoto: string
): LeaderProfile {
  const lower = item.name.toLowerCase();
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
