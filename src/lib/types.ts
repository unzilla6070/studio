import type { ImagePlaceholder } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Men' | 'Women';
  type: 'Stitched' | 'Unstitched';
  fabric: string;
  colors: string[];
  sizes: string[];
  image: ImagePlaceholder;
  variants?: Variant[];
};

export type CartItem = {
  product: Product;
  quantity: number;
  stitchingDetails?: StitchingDetails;
};

export type StitchingDetails = {
  type: 'standard' | 'custom';
  profileId?: string;
  measurements?: {
    chest: string;
    waist: string;
    sleeveLength: string;
    shirtLength: string;
  };
  sleeveStyle: string;
  notes: string;
};

export type Variant = {
  id: string;
  color: string;
  size: string;
  stock: number;
};

export type MeasurementProfile = {
  id: string;
  userId: string;
  name: string;
  measurements: {
    chest?: number;
    waist?: number;
    hips?: number;
    sleeveLength?: number;
    shirtLength?: number;
  };
};

export type Order = {
  id: string;
  userId: string;
  items: any[]; // Replace with proper OrderItem type
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  productionStatus?: 'Pending' | 'In Production' | 'Stitching Complete' | 'Quality Check';
  tailorId?: string;
  createdAt: any;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Customer' | 'Tailor' | 'Admin';
  createdAt?: any;
};
