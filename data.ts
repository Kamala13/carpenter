import { Product, Carpenter } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    shopId: 'shop1',
    title: 'Solid Oak Dining Table',
    category: 'Tables',
    price: 850,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1577146333195-66049514dd39?auto=format&fit=crop&q=80',
    description: 'Handcrafted solid oak dining table with natural finish.'
  },
  {
    id: '2',
    shopId: 'shop2',
    title: 'Walnut Bedside Cabinet',
    category: 'Storage',
    price: 240,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80',
    description: 'Elegant walnut bedside cabinet with two soft-close drawers.'
  },
  {
    id: '3',
    shopId: 'shop1',
    title: 'Minimalist Coffee Table',
    category: 'Tables',
    price: 180,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80',
    description: 'Modern minimalist design with reclaimed wood top.'
  },
  {
    id: '4',
    shopId: 'shop3',
    title: 'Artisan Bookshelf',
    category: 'Storage',
    price: 420,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80',
    description: 'Large modular bookshelf made from premium teak wood.'
  }
];

export const CARPENTERS: Carpenter[] = [
  {
    id: 'c1',
    name: 'David Miller',
    role: 'Master Carpenter',
    skills: ['Kitchen Cabinets', 'Fine Furniture', 'Wood Turning'],
    experience: '15 years',
    rating: 4.9,
    bio: 'Specializing in custom kitchen renovations and high-end cabinetry.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
    location: 'Portland, OR',
    phone: '1234567890'
  },
  {
    id: 'c2',
    name: 'Sarah Chen',
    role: 'Artisan Woodworker',
    skills: ['Hand Carving', 'Restoration', 'Furniture Design'],
    experience: '8 years',
    rating: 4.8,
    bio: 'Passionate about restoring antique furniture to its former glory.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80',
    location: 'Austin, TX',
    phone: '0987654321'
  },
  {
    id: 'c3',
    name: 'Marcus Thorne',
    role: 'Custom Framer',
    skills: ['Timber Framing', 'Outdoor Structures', 'Decking'],
    experience: '12 years',
    rating: 4.7,
    bio: 'Building durable outdoor structures that stand the test of time.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80',
    location: 'Denver, CO',
    phone: '5551234567'
  }
];
