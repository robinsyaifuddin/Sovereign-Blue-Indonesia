export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  image: string;
  desc: string;
  isFeatured?: boolean;
}

export const PPDB_FEES = [
  { item: "Program Adopsi Mangrove", amount: "Rp 50.000", note: "Per bibit dengan geotagging & monitoring" },
  { item: "Beasiswa AI & Future Skills", amount: "Rp 500.000", note: "Per peserta per bulan" },
  { item: "Dukungan Smart Farming & Pangan", amount: "Rp 250.000", note: "Per paket teknologi tepat guna" },
  { item: "Dukungan Demonstrasi Energi Hijau", amount: "Rp 1.000.000", note: "Per unit energi surya komunitas" }
];

export const SITE_INFO = {
  name: "Sovereign Blue Foundation",
  subName: "The SBF Indonesia",
  foundation: "Sovereign Blue Foundation (SBF)",
  tagline: "Advancing Intelligence, Resilience & Sustainability.",
  taglineId: "Menghubungkan Pariwisata, Pendidikan, dan Lingkungan untuk Masa Depan Indonesia yang Berkelanjutan",
  description:
    "Sovereign Blue Foundation (SBF) adalah yayasan nirlaba yang dirancang untuk mempercepat kemajuan ilmu pengetahuan, teknologi, dan pembangunan berkelanjutan melalui riset, inovasi, pendidikan, serta kolaborasi lintas sektor. Berkedudukan di Jakarta, Indonesia, SBF mengembangkan inisiatif yang menjawab tantangan nasional sekaligus permasalahan global, khususnya dalam bidang kecerdasan buatan (AI), ketahanan pangan, transisi energi hijau, konservasi, pendidikan, pariwisata berkelanjutan, dan ketahanan lingkungan.",
  commitment:
    "SBF berkomitmen menjadi penghubung antara pemerintah, perguruan tinggi, lembaga penelitian, dunia usaha, organisasi internasional, dan masyarakat dalam menciptakan solusi yang berbasis bukti, dapat diukur, dan dapat direplikasi.",
  closingQuote:
    "Sovereign Blue Foundation mengajak berbagai pihak untuk berkolaborasi dalam pengembangan kecerdasan buatan, ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan. Melalui riset, inovasi, dan kemitraan, kami berupaya menghadirkan dampak nyata bagi Indonesia serta membangun kerja sama internasional menuju Visi 2045.",
  legal: {
    kemenkumham: "Yayasan Nirlaba Terdaftar Resmi",
    kemenkumhamDate: "Jakarta, Indonesia",
    piagamKemenag: "AI & Sustainability Research Hub",
    nsp: "Visi Indonesia Emas 2045",
    establishedDate: "2021",
  },
  address: {
    village: "Pusat Koordinasi & AI Research Hub",
    district: "Jakarta",
    regency: "DKI Jakarta",
    province: "Indonesia",
    full: "Sekretariat Pusat Sovereign Blue Foundation (SBF), Jakarta, Indonesia"
  },
  leadership: {
    dewanPembina: {
      ketua: {
        name: "drg. Yulita Dora",
        role: "Ketua Dewan Pembina",
        image: "/Pengurus/dora.webp",
        desc: "Mengarahkan kebijakan strategis, visi, dan tata nilai keberlanjutan yayasan menuju Indonesia Emas 2045."
      },
      anggota: [
        {
          name: "Brigjen TNI (Purn) Simon Petrus Kamlasi",
          role: "Anggota Dewan Pembina",
          image: "/Pengurus/simon.webp",
          desc: "Pengarah ketahanan strategis nasional, kedaulatan kepulauan, dan kolaborasi lintas sektor."
        },
        {
          name: "Nurwahid Dimas Saputro, S.T, M.Eng.",
          role: "Anggota Dewan Pembina",
          image: "/Pengurus/dimas.webp",
          desc: "Pengarah teknologi, kecerdasan buatan (AI), inovasi rekayasa, dan tata kelola program."
        }
      ]
    },
    dewanPengawas: {
      ketua: {
        name: "Kolonel (Purn) Muhammad Ihsan, M.Sc (Lemhanas)",
        role: "Ketua Dewan Pengawas",
        image: "/Pengurus/ihsan.webp",
        desc: "Mengawasi tata kelola kepatuhan, akuntabilitas, dan integritas organisasi yayasan."
      }
    },
    pembina: {
      name: "drg. Yulita Dora",
      role: "Ketua Dewan Pembina",
      image: "/Pengurus/dora.webp",
      desc: "Mengarahkan kebijakan strategis, visi, dan tata nilai keberlanjutan yayasan."
    },
    pengawas: {
      name: "Kolonel (Purn) Muhammad Ihsan, M.Sc (Lemhanas)",
      role: "Ketua Dewan Pengawas",
      image: "/Pengurus/ihsan.webp",
      desc: "Mengawasi tata kelola kepatuhan, akuntabilitas, dan integritas organisasi yayasan."
    },
    founders: ["drg. Yulita Dora", "Kolonel (Purn) Muhammad Ihsan, M.Sc", "Nanda Vesti Naliu, S.M."],
    pengurus: [
      {
        name: "Nanda Vesti Naliu, S.M.",
        role: "Direktur Eksekutif & Ketua",
        image: "/Pengurus/nanda.webp",
        highlight: true
      },
      {
        name: "Robin Syaifuddin",
        role: "Direktur Komunikasi & Sekretaris",
        image: "/Pengurus/robin.webp"
      },
      {
        name: "Ages Marsela",
        role: "Direktur Operasional & Bendahara",
        image: "/Pengurus/ages.webp"
      },
      {
        name: "Nurwahid Dimas Saputro, S.T, M.Eng.",
        role: "Direktur Program & Pengembangan",
        image: "/Pengurus/dimas.webp"
      },
      {
        name: "Brayen Ariel, S.TP",
        role: "Direktur Kemitraan & Hubungan Internasional",
        image: "/Pengurus/brayen.webp"
      },
      {
        name: "Mutiara Ayumi",
        role: "Direktur Riset, Monitoring dan Evaluasi",
        image: "/Pengurus/mutiara.webp"
      }
    ]
  },
  contacts: {
    phone: "+62 887-4375-3253-03",
    whatsapp: "+62 887-4375-3253-03",
    email: "contact@sovereignblue.org",
    emailPartnership: "partnership@sovereignblue.org",
    emailPress: "press@sovereignblue.org",
    volunteerWa: "https://wa.me/628874375325303?text=Halo%20Tim%20Sovereign%20Blue%20Foundation,%20saya%20tertarik%20untuk%20berkolaborasi.",
    volunteerFormUrl: "/kontak",
    mapsUrl: "https://maps.google.com/?q=Jakarta+Indonesia",
    instagram: "https://www.instagram.com/sovereignbluefoundation",
    instagramHandle: "@sovereignbluefoundation",
    operationalHours: "Senin - Jumat: 09.00 - 17.00 WIB"
  },
  stats: [
    { value: "1.000+", label: "Target Pelatihan AI", sub: "Literasi & Talenta Digital (Tahun 4)" },
    { value: "500+", label: "Petani Terjangkau", sub: "Program Ketahanan Pangan & Smart Farming" },
    { value: "10+", label: "Kemitraan Strategis", sub: "Nasional & Internasional Aktif" },
    { value: "2045", label: "Visi Indonesia Emas", sub: "Global Living Laboratory" },
  ]
};

export const INDONESIA_CONTEXT = {
  eyebrow: "Global Living Laboratory",
  title: "Posisi Strategis Indonesia Menuju 2045",
  paragraphs: [
    "Indonesia merupakan negara kepulauan terbesar di dunia dengan lebih dari 17.000 pulau dan luas daratan sekitar 1,89 juta km², atau setara dengan sekitar 45% luas wilayah Uni Eropa yang mencapai sekitar 4,2 juta km². Dengan posisi geografis yang menghubungkan Samudra Hindia dan Samudra Pasifik, Indonesia memiliki nilai strategis dalam perdagangan internasional, keanekaragaman hayati, ketahanan pangan, transisi energi, dan pengembangan ekonomi masa depan.",
    "Sebagai salah satu negara dengan potensi sumber daya alam dan kekayaan ekosistem yang besar, Indonesia memiliki peluang untuk menjadi laboratorium inovasi berskala global (global living laboratory). Keragaman geografis, sosial, budaya, dan kondisi lingkungan menjadikan Indonesia wilayah strategis bagi pengembangan kecerdasan buatan (AI), teknologi pangan, energi hijau, konservasi, pendidikan, serta pariwisata berkelanjutan.",
    "Melalui Sovereign Blue Foundation (SBF) yang berkedudukan di Jakarta, potensi tersebut diarahkan menjadi inisiatif berbasis riset, teknologi, dan kolaborasi strategis. Dengan jangkauan program nasional dan kemitraan internasional, SBF berambisi menjadikan Indonesia sebagai pusat lahirnya solusi inovatif yang dapat direplikasi secara global, sekaligus berkontribusi terhadap pencapaian Indonesia Emas 2045."
  ],
  highlights: [
    { value: "17.000+", label: "Pulau di Nusantara" },
    { value: "1,89 Juta km²", label: "Luas Daratan (~45% Uni Eropa)" },
    { value: "2 Samudra", label: "Penghubung Hindia & Pasifik" }
  ]
};

export const PROBLEM_POINTS = [
  {
    number: "01",
    title: "Artificial Intelligence Transformation",
    desc: "Kesenjangan literasi, tata kelola etika, dan pemanfaatan AI untuk kepentingan publik serta daya saing talenta digital nasional."
  },
  {
    number: "02",
    title: "Food Security & Future Food",
    desc: "Tantangan ketahanan pangan nasional akibat perubahan iklim, rantai pasok pascapanen, dan kebutuhan pertanian presisi."
  },
  {
    number: "03",
    title: "Green Energy",
    desc: "Kebutuhan akselerasi transisi energi bersih, adopsi energi terbarukan di komunitas, dan penyiapan keterampilan hijau generasi muda."
  },
  {
    number: "04",
    title: "Climate & Biodiversity Crisis",
    desc: "Ancaman krisis iklim dan degradasi keanekaragaman hayati yang menuntut restorasi ekosistem serta pemantauan berbasis sains."
  },
  {
    number: "05",
    title: "Education & Future Skills",
    desc: "Ketimpangan akses pendidikan berkualitas, literasi teknologi keberlanjutan, dan kesiapan talenta menghadapi ekonomi masa depan."
  }
];

export const STRATEGIC_SOLUTIONS = [
  {
    title: "AI & Inovasi Digital",
    desc: "Mendorong pemanfaatan kecerdasan buatan yang etis, inklusif, dan berdampak langsung bagi kepentingan publik.",
    points: [
      "Pengembangan literasi AI dan etika teknologi.",
      "Penerapan AI untuk kepentingan publik.",
      "Inkubasi riset, inovasi, dan talenta digital."
    ]
  },
  {
    title: "Ketahanan Pangan",
    desc: "Memperkuat sistem pangan lokal melalui integrasi pertanian cerdas, riset nutrisi, dan teknologi pascapanen.",
    points: [
      "Pengembangan pertanian cerdas dan berkelanjutan.",
      "Inovasi teknologi pangan dan peningkatan kualitas nutrisi.",
      "Pemberdayaan masyarakat dan penguatan sistem pangan lokal."
    ]
  },
  {
    title: "Energi Hijau",
    desc: "Mempercepat transisi energi bersih yang adil melalui edukasi, proyek demonstrasi, dan kolaborasi riset.",
    points: [
      "Edukasi dan pengembangan energi terbarukan.",
      "Peningkatan keterampilan generasi muda di bidang teknologi hijau.",
      "Kolaborasi riset dan inovasi untuk mendukung transisi energi bersih."
    ]
  },
  {
    title: "Konservasi, Pendidikan & Pariwisata",
    desc: "Menyatukan konservasi ekosistem berbasis sains, pendidikan keberlanjutan, dan pariwisata regeneratif berbasis budaya.",
    points: [
      "Restorasi dan pemantauan keanekaragaman hayati berbasis sains.",
      "Pendidikan lingkungan, teknologi, dan talenta masa depan.",
      "Pengembangan pariwisata regeneratif yang memberdayakan komunitas."
    ]
  }
];

export const VISION_MISSION = {
  vision:
    "Pada tahun 2045, menjadi yayasan pelopor bertaraf internasional yang berpusat di Indonesia dalam pengembangan kecerdasan buatan (AI), ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan melalui riset, inovasi, serta kolaborasi strategis untuk mewujudkan masyarakat yang inklusif, tangguh, dan berdaya saing global.",
  missions: [
    {
      number: "01",
      title: "AI Etis & Inklusif",
      desc: "Mengembangkan pemanfaatan kecerdasan buatan yang etis, inklusif, dan bertanggung jawab untuk menjawab tantangan sosial, ekonomi, dan lingkungan."
    },
    {
      number: "02",
      title: "Ketahanan Pangan Berkelanjutan",
      desc: "Memperkuat ketahanan pangan melalui inovasi pertanian, riset, teknologi tepat guna, dan sistem pangan berkelanjutan."
    },
    {
      number: "03",
      title: "Transisi Energi Hijau",
      desc: "Mempercepat adopsi energi hijau dan mendukung transisi energi yang adil bagi masyarakat."
    },
    {
      number: "04",
      title: "Konservasi Berbasis Sains",
      desc: "Melindungi keanekaragaman hayati serta memperkuat konservasi dan ketahanan iklim berbasis sains."
    },
    {
      number: "05",
      title: "Pendidikan & Talenta Masa Depan",
      desc: "Meningkatkan akses pendidikan berkualitas dan mengembangkan talenta masa depan."
    },
    {
      number: "06",
      title: "Pariwisata Regeneratif",
      desc: "Mendorong pariwisata regeneratif yang menjaga lingkungan, budaya, dan kesejahteraan masyarakat."
    },
    {
      number: "07",
      title: "Kemitraan Strategis Global",
      desc: "Mengembangkan kemitraan strategis nasional dan internasional untuk memperluas dampak inovasi berkelanjutan."
    }
  ]
};

export const STRATEGIC_APPROACHES = [
  {
    title: "Integratif",
    desc: "Menyatukan pariwisata, pendidikan, dan lingkungan dalam satu kerangka pembangunan."
  },
  {
    title: "Partisipatif",
    desc: "Melibatkan masyarakat lokal sebagai subjek, bukan objek pembangunan."
  },
  {
    title: "Evidence-based",
    desc: "Merancang program berdasarkan data, riset, dan praktik terbaik."
  },
  {
    title: "Kolaboratif",
    desc: "Menggandeng multi-pihak dalam perencanaan hingga implementasi."
  }
];

export const FIVE_YEAR_ROADMAP = [
  {
    year: "Year 1",
    phase: "Fondasi & Penguatan Kelembagaan",
    items: [
      "Penguatan yayasan dan pusat koordinasi di Jakarta.",
      "Pembentukan AI & Sustainability Research Hub.",
      "Inisiasi 2 proyek percontohan prioritas.",
      "Pengembangan 5 kemitraan strategis awal."
    ]
  },
  {
    year: "Year 2",
    phase: "Implementasi & Inovasi",
    items: [
      "Implementasi pilot AI untuk pangan dan pendidikan.",
      "Demonstrasi energi hijau berbasis komunitas.",
      "Pelatihan 300 peserta literasi AI dan keberlanjutan.",
      "Inisiasi pemantauan konservasi berbasis teknologi."
    ]
  },
  {
    year: "Year 3",
    phase: "Perluasan Program",
    items: [
      "Pengembangan 3 lokasi percontohan pangan.",
      "Perluasan program AI dan energi hijau.",
      "Menjangkau 500 petani melalui program ketahanan pangan.",
      "Inisiasi 2 destinasi pariwisata berkelanjutan."
    ]
  },
  {
    year: "Year 4",
    phase: "Konsolidasi & Evaluasi",
    items: [
      "Pengembangan 3 proyek demonstrasi energi hijau.",
      "Penguatan 3 kawasan mitra konservasi.",
      "Pencapaian kumulatif 1.000 peserta pelatihan AI.",
      "Publikasi hasil riset dan rekomendasi kebijakan."
    ]
  },
  {
    year: "Year 5",
    phase: "Capaian & Reputasi Global",
    items: [
      "10 kemitraan nasional dan internasional aktif.",
      "Minimal 5 publikasi riset atau policy brief AI.",
      "Evaluasi dan publikasi laporan dampak lima tahun.",
      "Replikasi inovasi terpilih menuju Visi 2045."
    ]
  }
];

export const SUSTAINABILITY_MODEL = {
  intro:
    "Model Keberlanjutan adalah kerangka strategis yang dirancang untuk memastikan setiap program The SBF dapat berjalan secara konsisten, mandiri, dan berkesinambungan dalam jangka panjang. Model ini mengintegrasikan keberlanjutan finansial, keberlanjutan sosial melalui pemberdayaan masyarakat, serta keberlanjutan lingkungan melalui praktik konservasi yang terukur.",
  pillars: [
    {
      title: "Sumber Pendanaan",
      desc: "Diversifikasi sumber pendanaan melalui hibah internasional, program CSR korporasi, kemitraan akademik, serta kontribusi wisatawan."
    },
    {
      title: "Diversifikasi Nilai",
      desc: "Pengembangan produk lokal ramah lingkungan, paket wisata edukatif berbasis komunitas, dan program adopsi mangrove."
    },
    {
      title: "Reinvestasi Sosial",
      desc: "Keuntungan sebagian besar dikembalikan untuk membiayai program pendidikan, riset talenta, dan konservasi ekosistem."
    }
  ]
};

export const NAV_LINKS: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang-kami" },
  { label: "Program", href: "/program" },
  { label: "Galeri", href: "/galeri" },
  { label: "Berita", href: "/berita" },
];

export const PROGRAMS = [
  {
    id: "ai-digital",
    title: "Artificial Intelligence & Digital Innovation",
    tagline: "AI for Public Good, Responsible AI & AI Academy",
    desc: "Mendorong pemanfaatan kecerdasan buatan yang etis, inklusif, dan bertanggung jawab untuk menjawab tantangan pendidikan, pangan, dan lingkungan di Indonesia.",
    icon: "Cpu",
    highlights: [
      "AI for Public Good: inovasi AI untuk pendidikan, pangan dan lingkungan.",
      "Responsible AI: riset etika, tata kelola dan keamanan AI.",
      "AI Academy: literasi AI serta pengembangan talenta digital."
    ],
    results: "Target kumulatif 1.000 peserta pelatihan AI & 5 publikasi riset/policy brief AI."
  },
  {
    id: "food-security",
    title: "Food Security & Sustainable Agriculture",
    tagline: "Smart Farming, Food Innovation & Climate-Resilient Agriculture",
    desc: "Memperkuat ketahanan pangan nasional melalui pertanian presisi berbasis data, diversifikasi pangan lokal, teknologi pascapanen, serta adaptasi perubahan iklim.",
    icon: "Sprout",
    highlights: [
      "Smart Farming: pertanian presisi berbasis AI dan data.",
      "Food Innovation: diversifikasi pangan lokal dan teknologi pascapanen.",
      "Climate-Resilient Agriculture: adaptasi pertanian terhadap perubahan iklim."
    ],
    results: "3 lokasi percontohan pangan terpadu dan menjangkau 500+ petani mitra."
  },
  {
    id: "green-energy",
    title: "Green Energy & Climate Solutions",
    tagline: "Renewable Energy, Smart Energy & Green Skills",
    desc: "Mempercepat adopsi energi hijau yang adil melalui proyek demonstrasi energi surya komunitas, pengelolaan energi berbasis data, dan pelatihan keterampilan transisi energi.",
    icon: "Zap",
    highlights: [
      "Renewable Energy: demonstrasi energi surya dan teknologi bersih.",
      "Smart Energy: efisiensi serta pengelolaan energi berbasis data.",
      "Green Skills: pelatihan keterampilan transisi energi."
    ],
    results: "3 proyek demonstrasi energi hijau berbasis komunitas dan penguatan talenta teknologi bersih."
  },
  {
    id: "conservation-tourism",
    title: "Conservation, Education & Sustainable Tourism",
    tagline: "Biodiversity Conservation, Future Education & Regenerative Tourism",
    desc: "Menyatukan konservasi keanekaragaman hayati, pendidikan keberlanjutan, dan pariwisata regeneratif berbasis budaya dalam satu kerangka pembangunan terintegrasi.",
    icon: "Compass",
    highlights: [
      "Biodiversity Conservation: restorasi dan pemantauan ekosistem.",
      "Future Education: pendidikan lingkungan, teknologi dan keberlanjutan.",
      "Regenerative Tourism: pariwisata berbasis budaya dan konservasi."
    ],
    results: "Penguatan 3 kawasan mitra konservasi dan inisiasi 2 destinasi pariwisata berkelanjutan."
  }
];

export const FACILITIES = [
  {
    name: "AI & Sustainability Research Hub (Jakarta)",
    category: "Riset & Inovasi AI",
    desc: "Pusat koordinasi riset lintas sektor di Jakarta untuk pengembangan AI for Public Good, tata kelola Responsible AI, dan inkubasi talenta digital.",
    image: "/gambar/pendidikan.webp"
  },
  {
    name: "Laboratorium Smart Farming & Pangan Lokal",
    category: "Ketahanan Pangan",
    desc: "Lokasi percontohan pertanian presisi berbasis AI dan data, teknologi pascapanen higienis, serta diversifikasi pangan lokal tahan iklim.",
    image: "/gambar/asrama.webp"
  },
  {
    name: "Unit Demonstrasi Energi Surya Komunitas",
    category: "Energi Hijau",
    desc: "Fasilitas percontohan energi terbarukan dan pengelolaan Smart Energy berbasis data untuk mendukung transisi energi bersih masyarakat.",
    image: "/gambar/lingkungan.webp"
  },
  {
    name: "Stasiun Pemantauan Konservasi & Mangrove",
    category: "Konservasi Hayati",
    desc: "Kawasan mitra konservasi untuk restorasi ekosistem pesisir, pembibitan mangrove, dan pemantauan keanekaragaman hayati berbasis teknologi.",
    image: "/gambar/lingkungan.webp"
  },
  {
    name: "Sentra Future Education & Literasi Digital",
    category: "Pendidikan Masa Depan",
    desc: "Ruang belajar terpadu untuk pelatihan AI Academy, pendidikan lingkungan, dan peningkatan keterampilan generasi muda di bidang teknologi hijau.",
    image: "/gambar/halamandepan.webp"
  },
  {
    name: "Kawasan Percontohan Pariwisata Regeneratif",
    category: "Pariwisata Berkelanjutan",
    desc: "Destinasi wisata edukatif berbasis budaya dan konservasi yang menghubungkan pelestarian alam dengan kesejahteraan masyarakat lokal.",
    image: "/gambar/gerbangmasuk.webp"
  }
];

export const NEWS_DATA = [
  {
    id: "pembentukan-ai-sustainability-research-hub-jakarta",
    title: "Sovereign Blue Foundation Bentuk AI & Sustainability Research Hub di Jakarta",
    date: "15 Oktober 2024",
    timeAgo: "Terbaru",
    category: "AI & Inovasi",
    subCategory: "Research Hub",
    summary: "Langkah strategis Year 1 dalam memperkuat pusat koordinasi riset lintas sektor di Jakarta untuk pengembangan kecerdasan buatan yang etis, ketahanan pangan, dan transisi energi hijau menuju Visi 2045.",
    image: "/gambar/photo-1648518295678-f78670c35924.webp",
    isFeatured: true
  },
  {
    id: "ai-academy-latihan-literasi-ai-dan-keberlanjutan",
    title: "AI Academy: Mencetak Talenta Digital & Literasi AI untuk Kepentingan Publik",
    date: "28 September 2024",
    timeAgo: "2 minggu lalu",
    category: "Pendidikan",
    subCategory: "AI Academy",
    summary: "Program pelatihan literasi kecerdasan buatan dan etika teknologi bagi generasi muda guna menyiapkan talenta masa depan dalam ekosistem inovasi berkelanjutan.",
    image: "/gambar/photo-1710996655126-965234821bc9.webp"
  },
  {
    id: "program-smart-farming-dan-ketahanan-pangan-berkelanjutan",
    title: "Inisiasi Smart Farming: Pertanian Presisi Berbasis AI dan Data untuk Petani Lokal",
    date: "12 September 2024",
    timeAgo: "1 bulan lalu",
    category: "Ketahanan Pangan",
    subCategory: "Smart Farming",
    summary: "Penerapan teknologi tepat guna, diversifikasi pangan lokal, dan adaptasi pertanian terhadap perubahan iklim untuk menjangkau ratusan petani mitra.",
    image: "/gambar/photo-1704859597974-cb64079ef7e6.webp"
  },
  {
    id: "demonstrasi-energi-hijau-berbasis-komunitas",
    title: "Demonstrasi Energi Hijau Berbasis Komunitas dan Pelatihan Green Skills",
    date: "5 September 2024",
    timeAgo: "1 bulan lalu",
    category: "Energi Hijau",
    subCategory: "Renewable Energy",
    summary: "Pengembangan proyek demonstrasi energi surya dan pengelolaan energi berbasis data guna mempercepat adopsi energi bersih yang adil bagi masyarakat.",
    image: "/gambar/photo-1665317406419-20150aebbc50.webp"
  },
  {
    id: "pariwisata-regeneratif-dan-konservasi-ekosistem-berbasis-sains",
    title: "Integrasi Pariwisata Regeneratif dan Konservasi Ekosistem Berbasis Sains",
    date: "20 Agustus 2024",
    timeAgo: "2 bulan lalu",
    category: "Pariwisata & Konservasi",
    subCategory: "Regenerative Tourism",
    summary: "Menyatukan pariwisata edukatif berbasis budaya, adopsi mangrove, dan pemantauan keanekaragaman hayati berbasis teknologi bersama masyarakat lokal.",
    image: "/gambar/photo-1703769605307-395ace742240.webp"
  }
];

export const TICKER_NEWS = [
  {
    title: "AI & Sustainability Research Hub Jakarta Mulai Beroperasi",
    category: "AI & Inovasi",
    timeAgo: "Hari ini",
    image: "/gambar/photo-1648518295678-f78670c35924.webp"
  },
  {
    title: "AI Academy: Pelatihan Literasi AI & Etika Teknologi untuk Talenta Muda",
    category: "Pendidikan",
    timeAgo: "2 hari lalu",
    image: "/gambar/photo-1710996655126-965234821bc9.webp"
  },
  {
    title: "Pilot Smart Farming & Diversifikasi Pangan Lokal Berbasis Data",
    category: "Ketahanan Pangan",
    timeAgo: "4 hari lalu",
    image: "/gambar/photo-1704859597974-cb64079ef7e6.webp"
  },
  {
    title: "Demonstrasi Energi Surya & Pelatihan Green Skills Generasi Muda",
    category: "Energi Hijau",
    timeAgo: "1 minggu lalu",
    image: "/gambar/photo-1665317406419-20150aebbc50.webp"
  },
  {
    title: "Pariwisata Regeneratif & Pemantauan Konservasi Berbasis Teknologi",
    category: "Konservasi",
    timeAgo: "1 minggu lalu",
    image: "/gambar/photo-1703769605307-395ace742240.webp"
  }
];

export const LATEST_POSTS = [
  {
    title: "Riset Responsible AI: Membangun Tata Kelola & Keamanan AI untuk Publik",
    category: "AI & Inovasi",
    timeAgo: "1 jam lalu",
    image: "/gambar/photo-1648518295678-f78670c35924.webp"
  },
  {
    title: "Teknologi Pascapanen & Diversifikasi Pangan Lokal Tahan Perubahan Iklim",
    category: "Ketahanan Pangan",
    timeAgo: "3 jam lalu",
    image: "/gambar/photo-1704859597974-cb64079ef7e6.webp"
  },
  {
    title: "Pengelolaan Smart Energy Berbasis Data untuk Efisiensi Komunitas",
    category: "Energi Hijau",
    timeAgo: "5 jam lalu",
    image: "/gambar/photo-1665317406419-20150aebbc50.webp"
  },
  {
    title: "Kurikulum Future Education: Pendidikan Lingkungan & Keberlanjutan",
    category: "Pendidikan",
    timeAgo: "1 hari lalu",
    image: "/gambar/photo-1710996655126-965234821bc9.webp"
  }
];

export const DONT_MISS_NEWS = {
  tallLead: {
    title: "Indonesia sebagai Global Living Laboratory: Menghubungkan AI, Pangan, Energi & Konservasi Menuju 2045",
    category: "Visi 2045",
    timeAgo: "Hari ini",
    image: "/gambar/photo-1724258703289-06425e1578c2.webp"
  },
  gridItems: [
    {
      title: "Model Keberlanjutan SBF: Sinergi Hibah, CSR, Kemitraan Akademik & Reinvestasi Sosial",
      category: "Keberlanjutan",
      timeAgo: "2 hari lalu",
      image: "/gambar/photo-1665317406419-20150aebbc50.webp"
    },
    {
      title: "Pendekatan Partisipatif: Menjadikan Masyarakat Lokal Subjek Pembangunan",
      category: "Kolaborasi",
      timeAgo: "3 hari lalu",
      image: "/gambar/photo-1624106699541-02b0fa0d16a7.webp"
    },
    {
      title: "Pemantauan Konservasi & Keanekaragaman Hayati Berbasis Teknologi",
      category: "Konservasi",
      timeAgo: "4 hari lalu",
      image: "/gambar/photo-1691074428211-a0d783a37102.webp"
    },
    {
      title: "Roadmap 5 Tahun SBF: Dari Penguatan Kelembagaan hingga Reputasi Global",
      category: "Strategi",
      timeAgo: "5 hari lalu",
      image: "/gambar/photo-1710996655126-965234821bc9.webp"
    }
  ]
};

export const TOP_STORIES = [
  {
    rank: 1,
    title: "AI & Sustainability Research Hub Jakarta: Akselerasi Riset Lintas Sektor",
    timeAgo: "1 hari lalu",
    image: "/gambar/photo-1648518295678-f78670c35924.webp"
  },
  {
    rank: 2,
    title: "Smart Farming & Climate-Resilient Agriculture untuk 500+ Petani",
    timeAgo: "2 hari lalu",
    image: "/gambar/photo-1704859597974-cb64079ef7e6.webp"
  },
  {
    rank: 3,
    title: "Transisi Energi Hijau Berkeadilan melalui Demonstrasi Energi Surya",
    timeAgo: "3 hari lalu",
    image: "/gambar/photo-1665317406419-20150aebbc50.webp"
  },
  {
    rank: 4,
    title: "Pariwisata Regeneratif: Menggabungkan Budaya Lokal dan Konservasi",
    timeAgo: "4 hari lalu",
    image: "/gambar/photo-1703769605307-395ace742240.webp"
  },
  {
    rank: 5,
    title: "Program Adopsi Mangrove & Reinvestasi Sosial untuk Pendidikan",
    timeAgo: "5 hari lalu",
    image: "/gambar/premium_photo-1730035378960-0aab7e339ff2.webp"
  }
];

export const VOLUNTEER_ROLES = [
  {
    id: "peneliti-ai",
    title: "Peneliti & Fasilitator AI for Public Good",
    commitment: "Proyek Riset / Kolaborasi",
    location: "Jakarta & Hybrid",
    desc: "Mendukung riset etika AI, tata kelola teknologi, serta pelatihan literasi AI Academy bagi pelajar dan komunitas.",
    requirements: ["Latar belakang Ilmu Komputer, Data, atau Kebijakan Publik", "Minat kuat pada Responsible AI", "Mampu berkolaborasi lintas disiplin"]
  },
  {
    id: "spesialis-pangan-energi",
    title: "Relawan Lapangan Ketahanan Pangan & Energi Hijau",
    commitment: "1 - 3 Bulan Lapangan",
    location: "Lokasi Percontohan Nasional",
    desc: "Mendampingi implementasi Smart Farming, teknologi pascapanen, dan demonstrasi energi terbarukan berbasis komunitas.",
    requirements: ["Latar belakang Pertanian, Teknik Energi, atau Lingkungan", "Memiliki jiwa pemberdayaan masyarakat", "Siap terjun ke lokasi pilot"]
  },
  {
    id: "konservasi-edukasi",
    title: "Relawan Konservasi, Edukasi & Pariwisata Berkelanjutan",
    commitment: "Fleksibel / Ekspedisi",
    location: "Kawasan Mitra Konservasi",
    desc: "Mendukung pemantauan ekosistem berbasis teknologi, program Future Education, dan pengembangan paket wisata edukatif.",
    requirements: ["Latar belakang Biologi, Kelautan, Pendidikan, atau Pariwisata", "Komunikatif dan adaptif", "Berkomitmen pada prinsip keberlanjutan"]
  }
];

export const DONATION_PACKAGES = [
  {
    title: "Program Adopsi Mangrove",
    amount: "Rp 50.000",
    unit: "/ bibit",
    features: ["Bibit mangrove unggul", "Geotagging lokasi tanam", "Pemantauan berbasis teknologi", "Reinvestasi konservasi & edukasi"]
  },
  {
    title: "Dukungan AI Academy & Future Skills",
    amount: "Rp 500.000",
    unit: "/ peserta",
    features: ["Pelatihan literasi AI & etika teknologi", "Modul pendidikan keberlanjutan", "Pendampingan proyek inovasi", "Sertifikat kompetensi digital"]
  },
  {
    title: "Paket Smart Farming & Pangan Lokal",
    amount: "Rp 250.000",
    unit: "/ paket",
    features: ["Dukungan pertanian presisi berbasis data", "Teknologi pascapanen higienis", "Diversifikasi pangan lokal", "Pendampingan petani mitra"]
  },
  {
    title: "Demonstrasi Energi Hijau Komunitas",
    amount: "Rp 1.000.000",
    unit: "/ kontribusi",
    features: ["Pengembangan unit energi surya", "Pengelolaan Smart Energy berbasis data", "Pelatihan Green Skills pemuda", "Laporan dampak terukur"]
  }
];

export const GALLERY_CATEGORIES = [
  "Semua",
  "AI & Inovasi Digital",
  "Ketahanan Pangan",
  "Energi Hijau",
  "Konservasi & Lingkungan",
  "Pendidikan & Pariwisata"
] as const;

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Pemantauan Ekosistem & Konservasi Berbasis Sains",
    category: "Konservasi & Lingkungan",
    date: "15 Oktober 2024",
    location: "Kawasan Mitra Konservasi",
    image: "/gambar/photo-1691074428211-a0d783a37102.webp",
    desc: "Pemantauan dan restorasi keanekaragaman hayati berbasis teknologi bersama mitra riset dan komunitas lokal.",
    isFeatured: true
  },
  {
    id: "gal-2",
    title: "Pelatihan AI Academy & Future Education",
    category: "AI & Inovasi Digital",
    date: "08 Oktober 2024",
    location: "Jakarta & Pusat Belajar Mitra",
    image: "/gambar/photo-1710996655126-965234821bc9.webp",
    desc: "Peningkatan literasi AI, etika teknologi, dan keterampilan masa depan bagi generasi muda Indonesia.",
    isFeatured: true
  },
  {
    id: "gal-3",
    title: "Inovasi Pangan Lokal & Teknologi Pascapanen",
    category: "Ketahanan Pangan",
    date: "02 Oktober 2024",
    location: "Lokasi Percontohan Pangan",
    image: "/gambar/photo-1704859597974-cb64079ef7e6.webp",
    desc: "Pengembangan pertanian cerdas, diversifikasi pangan lokal, dan peningkatan kualitas nutrisi masyarakat.",
    isFeatured: true
  },
  {
    id: "gal-4",
    title: "Pariwisata Regeneratif Berbasis Budaya & Konservasi",
    category: "Pendidikan & Pariwisata",
    date: "18 September 2024",
    location: "Destinasi Pariwisata Berkelanjutan",
    image: "/gambar/photo-1703769605307-395ace742240.webp",
    desc: "Pengembangan paket wisata edukatif yang menjaga lingkungan, budaya lokal, dan kesejahteraan masyarakat.",
    isFeatured: true
  },
  {
    id: "gal-5",
    title: "Program Adopsi Mangrove & Ketahanan Iklim",
    category: "Konservasi & Lingkungan",
    date: "12 September 2024",
    location: "Kawasan Pesisir Nusantara",
    image: "/gambar/premium_photo-1730035378960-0aab7e339ff2.webp",
    desc: "Rehabilitasi ekosistem mangrove untuk mitigasi perubahan iklim dan perlindungan keanekaragaman hayati.",
    isFeatured: true
  },
  {
    id: "gal-6",
    title: "Kolaborasi Multi-Pihak & Kemitraan Akademik",
    category: "AI & Inovasi Digital",
    date: "05 September 2024",
    location: "Jakarta, Indonesia",
    image: "/gambar/photo-1648518295678-f78670c35924.webp",
    desc: "Sinergi antara pemerintah, perguruan tinggi, lembaga penelitian, dunia usaha, dan masyarakat.",
  },
  {
    id: "gal-7",
    title: "Demonstrasi Energi Surya & Smart Energy",
    category: "Energi Hijau",
    date: "28 Agustus 2024",
    location: "Komunitas Mitra Energi Hijau",
    image: "/gambar/photo-1665317406419-20150aebbc50.webp",
    desc: "Penerapan energi terbarukan dan pengelolaan efisiensi energi berbasis data untuk transisi energi bersih.",
  },
  {
    id: "gal-8",
    title: "Aksi Lingkungan & Pengelolaan Sumber Daya Berkelanjutan",
    category: "Konservasi & Lingkungan",
    date: "20 Agustus 2024",
    location: "Desa Mitra Keberlanjutan",
    image: "/gambar/photo-1660278988532-d55143363abb.webp",
    desc: "Keterlibatan aktif masyarakat lokal sebagai subjek utama dalam menjaga kelestarian lingkungan hidup.",
  }
];
