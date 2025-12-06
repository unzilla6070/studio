import type { Product, User, Order, MeasurementProfile } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const products: Product[] = [
  {
    id: '1',
    name: 'Azure Dream Lawn Suit',
    description:
      'A beautiful unstitched lawn suit in a vibrant teal color, featuring intricate embroidery on the neckline and sleeves. Perfect for summer.',
    price: 4500,
    category: 'Women',
    type: 'Unstitched',
    fabric: 'Lawn',
    colors: ['Teal', 'Blue'],
    sizes: ['Free Size'],
    image: PlaceHolderImages.find((img) => img.id === 'product-1')!,
  },
  {
    id: '2',
    name: 'Classic Cream Karandi',
    description:
      "A sophisticated men's unstitched suit in premium cream karandi fabric. Ideal for formal occasions and evening wear.",
    price: 6000,
    category: 'Men',
    type: 'Unstitched',
    fabric: 'Karandi',
    colors: ['Cream', 'Beige'],
    sizes: ['Free Size'],
    image: PlaceHolderImages.find((img) => img.id === 'product-2')!,
  },
  {
    id: '3',
    name: 'Elegant Beige Tunic',
    description:
      'A ready-to-wear stitched tunic in a soft beige hue. Minimalist design with a modern cut, suitable for casual and semi-formal events.',
    price: 7500,
    category: 'Women',
    type: 'Stitched',
    fabric: 'Cotton',
    colors: ['Beige'],
    sizes: ['S', 'M', 'L'],
    image: PlaceHolderImages.find((img) => img.id === 'product-3')!,
  },
  {
    id: '4',
    name: 'Floral Fantasy Print',
    description:
      'Unstitched lawn fabric with a vibrant, large-scale floral print. Comes with a separate chiffon dupatta and plain trousers fabric.',
    price: 3800,
    category: 'Women',
    type: 'Unstitched',
    fabric: 'Lawn',
    colors: ['Multi-color'],
    sizes: ['Free Size'],
    image: PlaceHolderImages.find((img) => img.id === 'product-4')!,
  },
  {
    id: '5',
    name: 'Muted Teal Waistcoat',
    description:
      "A stylish men's waistcoat in a muted teal shade. Perfect for layering over a kurta for a refined look.",
    price: 8500,
    category: 'Men',
    type: 'Stitched',
    fabric: 'Jamawar',
    colors: ['Muted Teal'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: PlaceHolderImages.find((img) => img.id === 'product-5')!,
  },
  {
    id: '6',
    name: 'Midnight Bloom Gown',
    description:
      'A stunning stitched evening gown with delicate beadwork on the bodice. The flowing silhouette adds a touch of glamour.',
    price: 15000,
    category: 'Women',
    type: 'Stitched',
    fabric: 'Chiffon',
    colors: ['Navy Blue'],
    sizes: ['S', 'M', 'L'],
    image: PlaceHolderImages.find((img) => img.id === 'product-6')!,
  },
  {
    id: '7',
    name: 'Crisp White Kurta',
    description:
      'A timeless stitched white cotton kurta for men. Features a clean, classic design suitable for any occasion.',
    price: 5500,
    category: 'Men',
    type: 'Stitched',
    fabric: 'Cotton',
    colors: ['White'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: PlaceHolderImages.find((img) => img.id === 'product-7')!,
  },
  {
    id: '8',
    name: 'Geometric Silk Charm',
    description:
      'Unstitched raw silk fabric featuring a modern geometric pattern. Rich texture and beautiful drape.',
    price: 9200,
    category: 'Women',
    type: 'Unstitched',
    fabric: 'Raw Silk',
    colors: ['Black', 'Gold'],
    sizes: ['Free Size'],
    image: PlaceHolderImages.find((img) => img.id === 'product-8')!,
  },
];

export const featuredProducts = products.slice(0, 4);

export const users: User[] = [
  { id: '1', name: 'Zainab Ahmed', email: 'zainab@example.com', role: 'Customer' },
  { id: '2', name: 'Ali Khan', email: 'ali.k@example.com', role: 'Customer' },
  { id: '3', name: 'Master Saleem', email: 'tailor.saleem@saram.com', role: 'Tailor' },
  { id: '4', name: 'Admin User', email: 'admin@saram.com', role: 'Admin' },
];

export const orders: Order[] = [
    { id: 'ORD-001', userId: '1', items: [ { productId: '3', quantity: 1 } ], total: 7500, status: 'Processing', productionStatus: 'In Production', tailorId: '3', createdAt: new Date('2023-10-26') },
    { id: 'ORD-002', userId: '2', items: [ { productId: '5', quantity: 1 }, { productId: '7', quantity: 1 } ], total: 14000, status: 'Shipped', createdAt: new Date('2023-10-25') },
    { id: 'ORD-003', userId: '1', items: [ { productId: '1', quantity: 1, stitching: true } ], total: 5500, status: 'Processing', productionStatus: 'Pending', createdAt: new Date('2023-10-27') },
    { id: 'ORD-004', userId: '2', items: [ { productId: '8', quantity: 1 } ], total: 9200, status: 'Delivered', createdAt: new Date('2023-10-20') },
];

export const measurementProfiles: MeasurementProfile[] = [
  {
    id: 'm1',
    userId: '1',
    name: 'My Standard Fit',
    measurements: {
      chest: 36,
      waist: 30,
      hips: 40,
      sleeveLength: 22,
      shirtLength: 42,
    },
  },
  {
    id: 'm2',
    userId: '1',
    name: 'Formal Fit',
    measurements: {
      chest: 36.5,
      waist: 30,
      hips: 40,
      sleeveLength: 22.5,
      shirtLength: 43,
    },
  },
];
