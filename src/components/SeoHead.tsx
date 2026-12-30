import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const SITE_URL = 'https://sovereignblue.web.id';
const SITE_NAME = 'Sovereign Blue Foundation';
const DEFAULT_IMAGE = `${SITE_URL}/logo.webp`;

interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbName?: string;
  noindex?: boolean;
}

const ROUTE_SEO_MAP_ID: Record<string, RouteSeo> = {
  '/': {
    title: `${SITE_NAME} — Advancing Intelligence, Resilience & Sustainability`,
    description:
      'Sovereign Blue Foundation (SBF) adalah yayasan nirlaba di Jakarta yang mempercepat kemajuan AI, ketahanan pangan, energi hijau, konservasi, pendidikan, dan pariwisata berkelanjutan menuju Indonesia Emas 2045.',
    canonicalPath: '/',
  },
  '/tentang-kami': {
    title: `Tentang Kami — Our Purpose and Mandate | ${SITE_NAME}`,
    description:
      'Profil, Our Purpose and Mandate, Visi 2045, 7 Misi Strategis, serta susunan Dewan Pembina, Dewan Pengawas, dan Pengurus Sovereign Blue Foundation (SBF) di Jakarta, Indonesia.',
    canonicalPath: '/tentang-kami',
    breadcrumbName: 'Tentang Kami',
  },
  '/about': {
    title: `Tentang Kami — Our Purpose and Mandate | ${SITE_NAME}`,
    description:
      'Profil, Our Purpose and Mandate, Visi 2045, 7 Misi Strategis, serta susunan Dewan Pembina, Dewan Pengawas, dan Pengurus Sovereign Blue Foundation (SBF) di Jakarta, Indonesia.',
    canonicalPath: '/tentang-kami',
    breadcrumbName: 'Tentang Kami',
  },
  '/program': {
    title: `Program Strategis | ${SITE_NAME}`,
    description:
      'Empat program utama Sovereign Blue Foundation: AI & Digital Innovation, Food Security & Sustainable Agriculture, Green Energy & Climate Solutions, serta Conservation, Education & Sustainable Tourism.',
    canonicalPath: '/program',
    breadcrumbName: 'Program',
  },
  '/programs/ai-digital': {
    title: `Artificial Intelligence & Digital Innovation | ${SITE_NAME}`,
    description:
      'Program literasi AI, etika teknologi, penerapan kecerdasan buatan untuk kepentingan publik, dan inkubasi talenta digital di Indonesia oleh Sovereign Blue Foundation.',
    canonicalPath: '/programs/ai-digital',
    breadcrumbName: 'AI & Digital Innovation',
  },
  '/programs/food-security': {
    title: `Food Security & Sustainable Agriculture | ${SITE_NAME}`,
    description:
      'Program ketahanan pangan, pertanian cerdas (smart farming), inovasi teknologi pangan dan nutrisi, serta pemberdayaan petani lokal oleh Sovereign Blue Foundation.',
    canonicalPath: '/programs/food-security',
    breadcrumbName: 'Food Security',
  },
  '/programs/green-energy': {
    title: `Green Energy & Climate Solutions | ${SITE_NAME}`,
    description:
      'Program edukasi energi terbarukan, proyek demonstrasi energi surya komunitas, dan pelatihan green skills untuk generasi muda oleh Sovereign Blue Foundation.',
    canonicalPath: '/programs/green-energy',
    breadcrumbName: 'Green Energy',
  },
  '/programs/conservation-tourism': {
    title: `Conservation, Education & Sustainable Tourism | ${SITE_NAME}`,
    description:
      'Program restorasi dan pemantauan keanekaragaman hayati berbasis sains, pendidikan keberlanjutan, dan pariwisata regeneratif oleh Sovereign Blue Foundation.',
    canonicalPath: '/programs/conservation-tourism',
    breadcrumbName: 'Conservation & Tourism',
  },
  '/galeri': {
    title: `Galeri & Dokumentasi Kegiatan | ${SITE_NAME}`,
    description:
      'Dokumentasi kegiatan, riset, pelatihan AI, ketahanan pangan, energi hijau, dan konservasi lingkungan oleh Sovereign Blue Foundation Indonesia.',
    canonicalPath: '/galeri',
    breadcrumbName: 'Galeri',
  },
  '/berita': {
    title: `Berita, Artikel & Wawasan | ${SITE_NAME}`,
    description:
      'Berita terbaru, artikel riset, dan pembaruan program Sovereign Blue Foundation seputar AI, pangan, energi hijau, konservasi, dan Visi Indonesia Emas 2045.',
    canonicalPath: '/berita',
    breadcrumbName: 'Berita',
  },
  '/news': {
    title: `Berita, Artikel & Wawasan | ${SITE_NAME}`,
    description:
      'Berita terbaru, artikel riset, dan pembaruan program Sovereign Blue Foundation seputar AI, pangan, energi hijau, konservasi, dan Visi Indonesia Emas 2045.',
    canonicalPath: '/berita',
    breadcrumbName: 'Berita',
  },
  '/kontak': {
    title: `Kontak & Kolaborasi | ${SITE_NAME}`,
    description:
      'Hubungi Sovereign Blue Foundation (SBF) Jakarta untuk kemitraan, kolaborasi riset, atau informasi pers melalui contact@sovereignblue.org, partnership@sovereignblue.org, atau WhatsApp +62 887-4375-3253-03.',
    canonicalPath: '/kontak',
    breadcrumbName: 'Kontak',
  },
  '/contact': {
    title: `Kontak & Kolaborasi | ${SITE_NAME}`,
    description:
      'Hubungi Sovereign Blue Foundation (SBF) Jakarta untuk kemitraan, kolaborasi riset, atau informasi pers melalui contact@sovereignblue.org, partnership@sovereignblue.org, atau WhatsApp +62 887-4375-3253-03.',
    canonicalPath: '/kontak',
    breadcrumbName: 'Kontak',
  },
};

const ROUTE_SEO_MAP_EN: Record<string, RouteSeo> = {
  '/': {
    title: `${SITE_NAME} — Advancing Intelligence, Resilience & Sustainability`,
    description:
      'Sovereign Blue Foundation (SBF) is a nonprofit foundation in Jakarta advancing AI, food security, green energy, conservation, education, and sustainable tourism toward Golden Indonesia 2045.',
    canonicalPath: '/',
  },
  '/tentang-kami': {
    title: `About Us — Our Purpose and Mandate | ${SITE_NAME}`,
    description:
      'Profile, Our Purpose and Mandate, Vision 2045, 7 Strategic Missions, and the Board of Trustees, Supervisory Board, and Executive Board of Sovereign Blue Foundation (SBF) in Jakarta, Indonesia.',
    canonicalPath: '/tentang-kami',
    breadcrumbName: 'About Us',
  },
  '/about': {
    title: `About Us — Our Purpose and Mandate | ${SITE_NAME}`,
    description:
      'Profile, Our Purpose and Mandate, Vision 2045, 7 Strategic Missions, and the Board of Trustees, Supervisory Board, and Executive Board of Sovereign Blue Foundation (SBF) in Jakarta, Indonesia.',
    canonicalPath: '/tentang-kami',
    breadcrumbName: 'About Us',
  },
  '/program': {
    title: `Strategic Programs | ${SITE_NAME}`,
    description:
      'Four core programs of Sovereign Blue Foundation: AI & Digital Innovation, Food Security & Sustainable Agriculture, Green Energy & Climate Solutions, and Conservation, Education & Sustainable Tourism.',
    canonicalPath: '/program',
    breadcrumbName: 'Programs',
  },
  '/programs/ai-digital': {
    title: `Artificial Intelligence & Digital Innovation | ${SITE_NAME}`,
    description:
      'AI literacy, technology ethics, public-good artificial intelligence applications, and digital talent incubation in Indonesia by Sovereign Blue Foundation.',
    canonicalPath: '/programs/ai-digital',
    breadcrumbName: 'AI & Digital Innovation',
  },
  '/programs/food-security': {
    title: `Food Security & Sustainable Agriculture | ${SITE_NAME}`,
    description:
      'Food security, smart farming, food technology and nutrition innovation, and local farmer empowerment by Sovereign Blue Foundation.',
    canonicalPath: '/programs/food-security',
    breadcrumbName: 'Food Security',
  },
  '/programs/green-energy': {
    title: `Green Energy & Climate Solutions | ${SITE_NAME}`,
    description:
      'Renewable energy education, community solar demonstration projects, and green skills training for youth by Sovereign Blue Foundation.',
    canonicalPath: '/programs/green-energy',
    breadcrumbName: 'Green Energy',
  },
  '/programs/conservation-tourism': {
    title: `Conservation, Education & Sustainable Tourism | ${SITE_NAME}`,
    description:
      'Science-based biodiversity restoration and monitoring, sustainability education, and regenerative tourism by Sovereign Blue Foundation.',
    canonicalPath: '/programs/conservation-tourism',
    breadcrumbName: 'Conservation & Tourism',
  },
  '/galeri': {
    title: `Gallery & Activity Documentation | ${SITE_NAME}`,
    description:
      'Documentation of research, AI training, food security, green energy, and environmental conservation activities by Sovereign Blue Foundation Indonesia.',
    canonicalPath: '/galeri',
    breadcrumbName: 'Gallery',
  },
  '/berita': {
    title: `News, Articles & Insights | ${SITE_NAME}`,
    description:
      'Latest news, research articles, and program updates from Sovereign Blue Foundation on AI, food security, green energy, conservation, and Golden Indonesia 2045.',
    canonicalPath: '/berita',
    breadcrumbName: 'News',
  },
  '/news': {
    title: `News, Articles & Insights | ${SITE_NAME}`,
    description:
      'Latest news, research articles, and program updates from Sovereign Blue Foundation on AI, food security, green energy, conservation, and Golden Indonesia 2045.',
    canonicalPath: '/berita',
    breadcrumbName: 'News',
  },
  '/kontak': {
    title: `Contact & Collaboration | ${SITE_NAME}`,
    description:
      'Contact Sovereign Blue Foundation (SBF) Jakarta for partnerships, research collaboration, or press inquiries via contact@sovereignblue.org, partnership@sovereignblue.org, or WhatsApp +62 887-4375-3253-03.',
    canonicalPath: '/kontak',
    breadcrumbName: 'Contact',
  },
  '/contact': {
    title: `Contact & Collaboration | ${SITE_NAME}`,
    description:
      'Contact Sovereign Blue Foundation (SBF) Jakarta for partnerships, research collaboration, or press inquiries via contact@sovereignblue.org, partnership@sovereignblue.org, or WhatsApp +62 887-4375-3253-03.',
    canonicalPath: '/kontak',
    breadcrumbName: 'Contact',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();
  const { isEn } = useLanguage();

  useEffect(() => {
    const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const isAdmin = cleanPath.startsWith('/admin');
    const isNewsDetail = cleanPath.startsWith('/berita/') || cleanPath.startsWith('/news/');
    const map = isEn ? ROUTE_SEO_MAP_EN : ROUTE_SEO_MAP_ID;

    let seo: RouteSeo;
    if (isAdmin) {
      seo = {
        title: `Admin Dashboard | ${SITE_NAME}`,
        description: isEn
          ? 'Internal administration panel of Sovereign Blue Foundation.'
          : 'Panel administrasi internal Sovereign Blue Foundation.',
        canonicalPath: '/admin',
        noindex: true,
      };
    } else if (map[cleanPath]) {
      seo = map[cleanPath];
    } else if (isNewsDetail) {
      const slug = cleanPath.split('/').slice(2).join('/');
      const readableTitle = slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      seo = {
        title: `${readableTitle} | ${SITE_NAME}`,
        description: isEn
          ? `Official article and updates from ${SITE_NAME}: ${readableTitle}.`
          : `Artikel dan informasi resmi dari ${SITE_NAME}: ${readableTitle}.`,
        canonicalPath: `/berita/${slug}`,
        breadcrumbName: readableTitle,
      };
    } else {
      seo = map['/'];
    }

    const canonicalUrl = `${SITE_URL}${seo.canonicalPath}`;

    document.title = seo.title;
    setMetaTag('name', 'title', seo.title);
    setMetaTag('name', 'description', seo.description);
    setMetaTag(
      'name',
      'robots',
      seo.noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setCanonical(canonicalUrl);

    setMetaTag('property', 'og:locale', isEn ? 'en_US' : 'id_ID');
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', DEFAULT_IMAGE);

    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:url', canonicalUrl);
    setMetaTag('name', 'twitter:image', DEFAULT_IMAGE);

    const scriptId = 'dynamic-breadcrumb-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    if (!seo.noindex && seo.breadcrumbName) {
      const items = [
        {
          '@type': 'ListItem',
          position: 1,
          name: isEn ? 'Home' : 'Beranda',
          item: `${SITE_URL}/`,
        },
        ...(isNewsDetail
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: isEn ? 'News' : 'Berita',
                item: `${SITE_URL}/berita`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: seo.breadcrumbName,
                item: canonicalUrl,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 2,
                name: seo.breadcrumbName,
                item: canonicalUrl,
              },
            ]),
      ];

      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items,
      });
      document.head.appendChild(script);
    }
  }, [pathname, isEn]);

  return null;
};
