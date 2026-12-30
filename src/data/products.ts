export interface Product {
  id: string;
  slug: string;
  name: string;
  price: string;
  flatImages: string[];
  detailImages: string[];
  description: string;
  fabric: string;
  hardware: string;
  sizes: string[];
}

export interface GalleryItem {
  id: string;
  image: string;
  caption: string;
  taggedProductSlug: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'short',
    name: 'SHORT',
    price: '$240',
    flatImages: [
      '/media/JustinDenim2259.JPEG',
      '/media/JustinDenim22311.png',
    ],
    detailImages: [
      '/media/JustinDenim2266.JPEG',
      '/media/JustinDenim2268.JPEG',
      '/media/JustinDenim2239.JPEG',
      '/media/JustinDenim2261.JPEG',
      '/media/JustinDenim2303.JPEG',
    ],
    description: 'Description.',
    fabric: 'Fabric',
    hardware: 'Hardware',
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    id: '2',
    slug: 'pant',
    name: 'PANT',
    price: '$280',
    flatImages: [
      '/media/JustinDenim2286.JPEG',
      '/media/JustinDenim22861.png',
    ],
    detailImages: [
      '/media/JustinDenim2292.JPEG',
      '/media/JustinDenim2293.JPEG',
      '/media/JustinDenim2296.JPEG',
    ],
    description: 'Description.',
    fabric: 'Fabric',
    hardware: 'Hardware',
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    id: '3',
    slug: 'hoodie',
    name: 'CAMO SNAPDOWN HOODIE',
    price: '$280',
    flatImages: [
      '/media/deepfried_weddingdress4_1776204803_3875408740736409611_243743688.png',
    ],
    detailImages: [
      '/media/detailhoodie.png',
    ],
    description: 'Description.',
    fabric: 'Fabric',
    hardware: 'Hardware',
    sizes: ['28', '30', '32', '34', '36'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    image: '/media/deepfried_weddingdress4_1776204803_3875408740736409611_243743688.png',
    caption: 'Look 01',
    taggedProductSlug: 'hoodie',
  },
  {
    id: 'g2',
    image: '/media/deepfried_weddingdress4_1776204803_3875408718892479457_243743688.png',
    caption: 'Look 02',
    taggedProductSlug: 'hoodie',
  },
];
