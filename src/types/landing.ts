import type { FAQItem } from './common';

export interface ComparisonRow {
  name: string;
  speed: string;
  equipment: string;
  suitable: string;
  price: string;
  slug: string;
  detailRoute: string;
}

export interface InternetLandingData {
  meta: { title: string; description: string };
  hero: {
    title: string;
    subtitle: string;
    desktopImage: string;
    mobileImage: string;
    bgFallback: string;
    ctaLabel: string;
  };
  comboSection: {
    title: string;
    description: string;
    packageSlugs: string[];
  };
  familySection: {
    titleTemplate: string;
    description: string;
    packageSlugs: string[];
  };
  promotions: {
    heading: string;
    items: Array<{ title: string; description: string; icon: string }>;
  };
  consultationForm: {
    heading: string;
    notice: string;
    submitLabel: string;
  };
  article: {
    title: string;
    intro: string;
    whyTitle: string;
    whySubtitle: string;
    whyParagraphs: string[];
    closingTitle: string;
    closingBody: string;
    images: string[];
  };
  comparisonTables: {
    heading: string;
    internetOnly: { title: string; rows: ComparisonRow[] };
    combo: { title: string; rows: ComparisonRow[] };
  };
  faqs: FAQItem[];
}

export interface SportzoneMatch {
  id: string;
  scheduledAt: string;
  status: string;
  timeLabel: string;
  scoreFinal: number[] | null;
  homeTeam: { name: string; shortCode: string; logo: string };
  awayTeam: { name: string; shortCode: string; logo: string };
}

export interface SportzoneRound {
  index: number;
  name: string;
  matches: SportzoneMatch[];
}

export interface SportzoneStandingRow {
  rank: number;
  teamName: string;
  teamLogo: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  recentResults: string[];
}

export interface SportzoneData {
  upcoming: { activeRound: string; rounds: SportzoneRound[] };
  past: { activeRound: string; rounds: SportzoneRound[] };
  standings: SportzoneStandingRow[];
}

export interface PremierLeagueLandingData {
  meta: { title: string; description: string };
  backgrounds: {
    main: string;
    section2: string;
    section3: string;
    eplIcon: string;
    promoLighten: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    desktopImage: string;
    mobileImage: string;
    modal: {
      notInternetImgDesktop: string;
      notInternetImgMobile: string;
      hasInternetImgDesktop: string;
      hasInternetImgMobile: string;
    };
  };
  highlightComparison: {
    title: string;
    subtitle: string;
    featuredIds: string[];
    personas: Record<string, string>;
  };
  comboSection: { title: string; description: string };
  vvipSection: { title: string; description: string };
  promotionSection: {
    title: string;
    subtitle: string;
    bannerImage: string;
    cards: Array<{ title: string; description: string; icon: string }>;
  };
  pressNews: {
    title: string;
    items: Array<{ title: string; source: string; image: string; logo: string }>;
  };
  faqsTitle: string;
  faqs: FAQItem[];
}

export interface CameraLandingData {
  meta: { title: string; description: string };
  heroBanners: Array<{
    title: string;
    desktopImage: string;
    mobileImage: string;
    targetRoute: string;
  }>;
  bestsellersSection: {
    title: string;
    banner: string;
    productSlugs: string[];
  };
  productsSection: {
    title: string;
    description: string;
    productSlugs: string[];
  };
  comboSection: {
    title: string;
    description: string;
    packageSlugs: string[];
  };
  whyChoose: {
    title: string;
    videoBannerTitle: string;
    videoImage: string;
    videoUrl: string;
    cards: Array<{ title: string; description: string }>;
  };
  appFeatures: {
    title: string;
    image: string;
    bullets: string[];
  };
  highlightTech: {
    title: string;
    subtitle: string;
    cards: Array<{ title: string; points: string[] }>;
  };
  awards: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; subtitle: string }>;
  };
}
