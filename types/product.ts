export type ProductSlug = "classic" | "infused" | "nic-plus";

export interface Product {
  slug: ProductSlug;
  name: string;
  tagline: string;
  description: string;
  color: string;
  accentColor?: string; // For NIC+ green "+"
  price: number;
  packCount: number;
  image: string;
  disclaimer: string;
  nicotine: boolean;
  features: string[];
}

export interface Config {
  nicPlusEnabled: boolean;
  nicPlusAgeGate: boolean;
}
