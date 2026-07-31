export interface Product {
  id: string;
  name: string;
  category: 'Oxford & Formal' | 'Leather Boots' | 'Loafers & Monks' | 'Leather Bags' | 'Belts & Wallets' | 'Jackets';
  price: number;
  image: string;
  description: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  material: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}
