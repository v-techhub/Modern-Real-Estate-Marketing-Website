export type ListingCategory =
  | "buy"
  | "rent"
  | "new-developments"
  | "commercial";

export interface PropertyListing {
  id: string;
  title: string;
  tagline: string;
  location: string;
  country: string;
  propertyType: "Villa" | "Residence" | "Chalet" | "Penthouse";
  category: ListingCategory;
  price: number;
  priceLabel: string;
  areaSqm: number;
  floors: number;
  beds: number;
  baths: number;
  image: string;
  gallery: string[];
  summary: string;
  narrative: string[];
  materials: { name: string; origin: string }[];
  neighborhood: { label: string; value: string }[];
  highlights: string[];
  advisorId: string;
}

export interface ServiceStep {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  floorplanCaption: string;
}

export interface ExpertAgent {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviews: number;
  phoneMasked: string;
  phoneFull: string;
  image: string;
  specialty: string;
}

export interface InvestmentMetric {
  id: string;
  label: string;
  value: string;
  bars: { month: string; value: number; display: string }[];
}

export interface InvestmentOffer {
  id: string;
  title: string;
  location: string;
  areaSqm: number;
  floors: number;
  beds: number;
  baths: number;
  description: string;
  monthlyIncome: string;
  roi: string;
  annualReturn: string;
  image: string;
}
