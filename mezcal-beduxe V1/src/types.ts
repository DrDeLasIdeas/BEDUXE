export interface Variety {
  id: string;
  name: string;
  scientificName: string;
  type: string;
  alcVolume: string;
  color: string;
  aroma: string;
  taste: string;
  smokeIntensity: number; // 1-5
  sweetnessIntensity: number; // 1-5
  herbalIntensity: number; // 1-5
  fruitIntensity: number; // 1-5
  earthyIntensity: number; // 1-5
  masterMezcalero: string;
  origin: string;
  pairing: string;
  accentColor: string; // Tailwind hex color
  bgColor: string; // matching shade
  description: string;
  quote: string;
}

export interface HistorySlide {
  image: string;
  label: string;
  title: string;
  spec: string;
  quote: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  curiosity: string;
}
