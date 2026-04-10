export type Stage = 'Seed' | 'Series A' | 'Series B' | 'Series C' | 'Series D' | 'IPO';
export type Sector = 'AI' | 'Fintech' | 'Health' | 'Climate' | 'SaaS' | 'Defense' | 'Space';

export interface Investor {
  name: string;
  lat: number;
  lng: number;
  city: string;
}

export interface FundingRound {
  id: string;
  company: string;
  description: string;
  sector: Sector;
  stage: Stage;
  amount: number;       // USD millions
  valuation?: number;   // USD millions
  date: string;         // ISO date string
  lat: number;
  lng: number;
  city: string;
  country: string;
  investors: Investor[];
  employees?: number;
  founded?: number;
}

export interface Filters {
  stage: Stage | 'All';
  sector: Sector | 'All';
}

export interface GlobePoint {
  lat: number;
  lng: number;
  size: number;
  color: string;
  round: FundingRound;
}

export interface GlobeArc {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: string;
  round: FundingRound;
}
