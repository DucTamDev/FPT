export interface NavAnchor {
  label: string;
  hash: string;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  description: string;
  anchors: NavAnchor[];
}

export interface NavigationData {
  brand: {
    name: string;
    logo: string;
    footerLogo: string;
    bctBadge: string;
    hotline: string;
    email: string;
    phone: string;
  };
  promoMarquee: string;
  navItems: NavItem[];
  icons: Record<string, string>;
  footer: {
    companyName: string;
    representative: string;
    address: string;
    businessLicense: string;
    telecomLicense: string;
    columns: Array<{
      title: string;
      links?: Array<{ label: string; path: string }>;
      items?: string[];
    }>;
  };
}

export interface LocationCity {
  id: string;
  name: string;
  zone: 'inner' | 'province';
  zoneLabel: string;
}

export interface LocationsData {
  defaultCity: string;
  cities: LocationCity[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ConsultTarget {
  name: string;
  priceText?: string;
  summary?: string;
  sourceRoute?: string;
}
