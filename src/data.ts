import { Product, Review } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Executive Wholecut Oxford',
    category: 'Oxford & Formal',
    price: 18500,
    image: '/images/shoes_oxford.png',
    description: 'Handcrafted from a single piece of full-grain Italian calfskin with Goodyear welt construction and a hand-burnished cognac patina finish.',
    isBestSeller: true,
    material: 'Full-Grain Italian Calfskin'
  },
  {
    id: 'p2',
    name: 'Heritage Goodyear Chelsea Boot',
    category: 'Leather Boots',
    price: 21000,
    image: '/images/shoes_chelsea.png',
    description: 'Rugged elegance forged with vegetable-tanned pull-up leather, elastic side goring, and a heavy-duty stacked leather heel.',
    isBestSeller: true,
    material: 'Vegetable-Tanned Leather'
  },
  {
    id: 'p3',
    name: 'Artisanal Suede Loafer',
    category: 'Loafers & Monks',
    price: 15800,
    image: '/images/shoes_loafer.png',
    description: 'Timeless silhouette cut from butter-soft suede leather with custom memory foam leather insoles and leather stacked soles.',
    isNew: true,
    material: 'Hand-Selected Calfskin Suede'
  },
  {
    id: 'p4',
    name: 'Sovereign Double Monkstrap',
    category: 'Oxford & Formal',
    price: 19200,
    image: '/images/shoes_oxford.png',
    description: 'Solid brass buckles paired with rich mahogany hand-patinated leather for the quintessential modern statesman.',
    isBestSeller: true,
    material: 'Full-Grain Mahogany Calfskin'
  },
  {
    id: 'p5',
    name: 'Voyager Leather Duffle Bag',
    category: 'Leather Bags',
    price: 26500,
    image: '/images/leather_duffle_bag.png',
    description: 'Spacious weekender duffle crafted from thick drum-dyed harness leather with solid copper rivets and reinforced handles.',
    isBestSeller: true,
    material: 'Heavy Duty Harness Leather'
  },
  {
    id: 'p6',
    name: 'Imperial Leather Biker Jacket',
    category: 'Jackets',
    price: 34000,
    image: '/images/leather_jacket.png',
    description: 'Classic asymmetrical motorcycle jacket tailored from soft nappa lambskin leather with antiqued brass YKK zippers.',
    isNew: true,
    material: 'Premium Nappa Lambskin'
  },
  {
    id: 'p7',
    name: 'Signature Dress Leather Belt',
    category: 'Belts & Wallets',
    price: 3400,
    image: '/images/leather_belt.png',
    description: 'Single-strip full-grain bridle leather belt with hand-beveled edges and a polished solid brass buckle.',
    material: 'Full-Grain Bridle Leather'
  },
  {
    id: 'p8',
    name: 'Minimalist Bifold Leather Wallet',
    category: 'Belts & Wallets',
    price: 2800,
    image: '/images/leather_wallet.png',
    description: 'Slim RFID-protected wallet stitched with wax-coated thread, designed to develop a rich, lustrous patina over time.',
    material: 'Vegetable-Tanned Cowhide'
  }
];

export const reviews: Review[] = [
  {
    id: 'r1',
    author: 'Vikram S.',
    rating: 5,
    text: 'The leather aroma and hand-finished patina on the Wholecut Oxfords are breathtaking. Pure luxury craftsmanship from Ambur.',
    date: '2 weeks ago'
  },
  {
    id: 'r2',
    author: 'Rahul M.',
    rating: 5,
    text: 'The Heritage Chelsea boots broke in after just three wears. The Goodyear welt stitch quality is top-notch.',
    date: '1 month ago'
  },
  {
    id: 'r3',
    author: 'Karthik N.',
    rating: 5,
    text: 'Bought the Voyager Leather Duffle. The thick harness leather feels indestructible and looks even better after travel.',
    date: '3 weeks ago'
  }
];

export const WHATSAPP_NUMBER = '919876543210';

export interface InstagramPost {
  id: string;
  image: string;
  likes: string;
  comments: string;
  isVideo?: boolean;
}

export const instagramFeed: InstagramPost[] = [
  { id: 'ig1', image: '/images/ig_masonry_1.png', likes: '1,245', comments: '42' },
  { id: 'ig2', image: '/images/leather_duffle_bag.png', likes: '3,890', comments: '156' },
  { id: 'ig3', image: '/images/ambur_workshop.png', likes: '5,602', comments: '210', isVideo: true },
  { id: 'ig4', image: '/images/shoes_oxford.png', likes: '2,100', comments: '89' },
  { id: 'ig5', image: '/images/ig_masonry_2.png', likes: '4,500', comments: '120', isVideo: true },
  { id: 'ig6', image: '/images/leather_jacket.png', likes: '8,901', comments: '345' },
];

export interface CustomerReel {
  id: string;
  customerName: string;
  location: string;
  quote: string;
  thumbnail: string;
}

export const customerReels: CustomerReel[] = [
  {
    id: 'cr1',
    customerName: 'Customer',
    location: 'Bangalore',
    quote: '"Received exactly what I saw on Instagram."',
    thumbnail: '/images/hero_artisan_stitching.png'
  },
  {
    id: 'cr2',
    customerName: 'Customer',
    location: 'Mumbai',
    quote: '"The patina on these boots is unbelievable in person."',
    thumbnail: '/images/shoes_chelsea.png'
  },
  {
    id: 'cr3',
    customerName: 'Customer',
    location: 'Delhi',
    quote: '"Best leather duffle bag I have ever traveled with."',
    thumbnail: '/images/ig_masonry_2.png'
  }
];
