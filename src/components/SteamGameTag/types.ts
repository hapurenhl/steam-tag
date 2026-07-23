export interface PriceOverview {
  currency: string;
  initial: number;
  final: number;
  discount_percent: number;
  initial_formatted: string;
  final_formatted: string;
}

export interface SteamApiResponse {
  name: string;
  type: string;
  is_free: boolean;
  price_overview?: PriceOverview;
  header_image: string;
  capsule_image: string;
  genres: { description: string }[];
  developers: string[];
  publishers: string[];
  release_date: { date: string };
}

export interface SteamGame {
  appId: number;
  name: string;
  price: {
    currency: string;
    initial: number;
    final: number;
    discountPercent: number;
    formatted: string;
  };
  isFree: boolean;
  genres: string[];
  developers: string[];
  publishers: string[];
  releaseDate: string;
  headerImage: string;
  storeUrl: string;
  lastUpdated: string;
}

export interface SteamGameTagProps {
  appId: number;
  className?: string;
  onClick?: (game: SteamGame) => void;
  showDiscountTag?: boolean;
  autoRefresh?: boolean;
  refreshInterval?: number;
  language?: 'zh' | 'en';
}