export interface StorageCycleOption {
  months: number;
  label: string;
  cloudPrice: number;
}

export interface StoragePlanOption {
  id: string;
  name: string;
  description: string;
  cycles: StorageCycleOption[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductHighlight {
  heading: string;
  body: string;
}

export interface CameraProduct {
  id: string;
  slug: string;
  name: string;
  category: 'camera';
  basePrice: number;
  installFeeNote: string;
  shortDescription: string;
  cardImageDesktop: string;
  cardImageMobile: string;
  gallery: string[];
  storagePlans: StoragePlanOption[];
  specs: ProductSpec[];
  highlights: ProductHighlight[];
  priceTooltip: string;
  detailRoute: string;
}

export interface VvipCycleOption {
  months: number;
  label: string;
  totalPrice: number;
}

export interface VvipPackage {
  id: string;
  slug: string;
  name: string;
  category: 'fpt-play';
  basePrice: number;
  shortDescription: string;
  cardImageDesktop: string;
  cardImageMobile: string;
  gallery: string[];
  cycles: VvipCycleOption[];
  features: string[];
  highlights: ProductHighlight[];
  detailRoute: string;
}
