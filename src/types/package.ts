import type { FAQItem } from './common';

export interface PackageBadge {
  code: string;
  name: string;
  backgroundColor: string;
  textColor: string;
}

export interface IncludedItem {
  title: string;
  image: string;
}

export interface PrivilegeItem {
  title: string;
  description: string;
  icon: string;
}

export interface InternetPackage {
  id: string;
  slug: string;
  name: string;
  category: 'internet' | 'combo-vvip' | 'combo-camera';
  price: number;
  priceUnit: string;
  priceNote: string;
  downloadSpeed: string;
  uploadSpeed: string;
  connectedDevices: string;
  badges: PackageBadge[];
  features: string[];
  detailBullets: string[];
  includedItems: IncludedItem[];
  privileges: PrivilegeItem[];
  promotionNote: string;
  faqs: FAQItem[];
  images: {
    cardDesktop: string;
    cardMobile: string;
    heroDesktop: string;
    heroMobile: string;
  };
  detailRoute: string;
}

export interface PremierLeagueCombo {
  id: string;
  name: string;
  priceProvince: number;
  priceInner: number | null;
  download: string;
  upload: string;
  devices: string;
  concurrentMatches: string;
  badge: string;
  image: string;
  detailRoute: string;
  features: string[];
}
