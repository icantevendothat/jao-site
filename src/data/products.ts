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
  {
    id: 'g4',
    image: 'media/IMG_0926.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g5',
    image: 'media/IMG_0928.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g6',
    image: 'media/IMG_0930.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g7',
    image: 'media/IMG_0931.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g8',
    image: 'media/IMG_0934.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g9',
    image: 'media/IMG_1506.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g10',
    image: 'media/IMG_1508.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g11',
    image: 'media/IMG_1510.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'short',
  },
  {
    id: 'g12',
    image: 'media/IMG_3182.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'pant',
  },
  {
    id: 'g13',
    image: 'media/IMG_3238.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'pant',
  },
  {
    id: 'g14',
    image: 'media/IMG_3248.JPG',
    caption: 'Look 02',
    taggedProductSlug: 'pant',
  },
  {
    id: 'g15',
    image: 'media/IMG_7089.PNG',
    caption: 'Look 02',
    taggedProductSlug: 'hoodie',
  },
  {
    id: 'g16',
    image: 'media/IMG_7093.PNG',
    caption: 'Look 02',
    taggedProductSlug: 'hoodie',
  },
  {
    id: 'g17',
    image: 'media/IMG_9465.PNG',
    caption: 'Look 02',
    taggedProductSlug: 'pant',
  },
  {
    id: 'g18',
    image: 'media/IMG_9469.PNG',
    caption: 'Look 02',
    taggedProductSlug: 'pant',
  },
  {
    id: 'g19',
    image: 'media/IMG_9783.PNG',
    caption: 'Look 02',
    taggedProductSlug: 'pant',
  }
];





 
 







 

 
