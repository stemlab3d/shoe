import { t, type Locale, type TranslationKey } from '../i18n';

export type Category =
  'sandals' | 'high-heels' | 'pumps' | 'flats' | 'boots' | 'wedges' | 'slippers' | 'others';
export const categories: { id: Category; key: TranslationKey }[] = [
  { id: 'sandals', key: 'sandals' },
  { id: 'high-heels', key: 'highHeels' },
  { id: 'pumps', key: 'pumps' },
  { id: 'flats', key: 'flats' },
  { id: 'boots', key: 'boots' },
  { id: 'wedges', key: 'wedges' },
  { id: 'slippers', key: 'slippers' },
  { id: 'others', key: 'others' },
];
export interface Manufacturer {
  id: string;
  name: string;
  monogram: string;
  categories: Category[];
  services: string[];
  region: string;
  image: string;
  demo: boolean;
  description?: Partial<Record<Locale, string>>;
  website?: string;
  email?: string;
  whatsapp?: string;
  address?: string;
}
export interface Brand {
  description?: Partial<Record<Locale, string>>;
  id: string;
  name: string;
  manufacturerId: string;
  image: string;
  demo: boolean;
}
export interface Product {
  id: string;
  series: string;
  model: string;
  category: Category;
  manufacturerId: string;
  brandId?: string;
  image: string;
  images: string[];
  tag: 'featured' | 'newArrival' | 'seasonal';
  tone: string;
  demo: boolean;
  name?: Partial<Record<Locale, string>>;
  description?: Partial<Record<Locale, string>>;
  specifications?: {
    materials?: Partial<Record<Locale, string>>;
    sizes?: string;
    colors?: Partial<Record<Locale, string>>;
    moq?: string;
  };
}

// Preview records only. No production capacity, material, MOQ or sales claim is inferred from photos.
export const manufacturers: Manufacturer[] = [
  {
    id: 'atelier-01',
    name: 'Atelier 01',
    monogram: 'A / 01',
    categories: ['pumps', 'high-heels'],
    services: ['OEM', 'ODM'],
    region: 'Huidong',
    image: '/images/heels.jpg',
    demo: true,
  },
  {
    id: 'coastal-studio',
    name: 'Coastal Studio',
    monogram: 'cs.',
    categories: ['flats', 'boots'],
    services: ['ODM', 'Wholesale'],
    region: 'Huidong',
    image: '/images/flats.jpg',
    demo: true,
  },
  {
    id: 'forme-footwear',
    name: 'Forme Footwear',
    monogram: 'f.',
    categories: ['pumps', 'high-heels'],
    services: ['OEM', 'Wholesale'],
    region: 'Huidong',
    image: '/images/strap.jpg',
    demo: true,
  },
];
export const brands: Brand[] = [
  {
    id: 'atelier-edit',
    name: 'ATELIER EDIT',
    manufacturerId: 'atelier-01',
    image: '/images/heels.jpg',
    demo: true,
  },
  {
    id: 'coastal-form',
    name: 'COASTAL FORM',
    manufacturerId: 'coastal-studio',
    image: '/images/detail.jpg',
    demo: true,
  },
];
export const products: Product[] = [
  {
    id: 'epure-01',
    series: 'Épure',
    model: 'DEMO-001',
    category: 'high-heels',
    manufacturerId: 'atelier-01',
    brandId: 'atelier-edit',
    image: '/images/heels.jpg',
    images: ['/images/heels.jpg'],
    tag: 'featured',
    tone: '#d2c3b2',
    demo: true,
  },
  {
    id: 'azur-02',
    series: 'Azur',
    model: 'DEMO-002',
    category: 'pumps',
    manufacturerId: 'atelier-01',
    brandId: 'atelier-edit',
    image: '/images/hero.jpg',
    images: ['/images/hero.jpg'],
    tag: 'newArrival',
    tone: '#558d9d',
    demo: true,
  },
  {
    id: 'terre-03',
    series: 'Terre',
    model: 'DEMO-003',
    category: 'boots',
    manufacturerId: 'coastal-studio',
    brandId: 'coastal-form',
    image: '/images/detail.jpg',
    images: ['/images/detail.jpg'],
    tag: 'seasonal',
    tone: '#996a40',
    demo: true,
  },
  {
    id: 'sauge-04',
    series: 'Sauge',
    model: 'DEMO-004',
    category: 'flats',
    manufacturerId: 'coastal-studio',
    brandId: 'coastal-form',
    image: '/images/flats.jpg',
    images: ['/images/flats.jpg'],
    tag: 'featured',
    tone: '#528876',
    demo: true,
  },
  {
    id: 'notte-05',
    series: 'Notte',
    model: 'DEMO-005',
    category: 'pumps',
    manufacturerId: 'forme-footwear',
    image: '/images/sandals.jpg',
    images: ['/images/sandals.jpg'],
    tag: 'featured',
    tone: '#273845',
    demo: true,
  },
  {
    id: 'rouge-06',
    series: 'Rouge',
    model: 'DEMO-006',
    category: 'high-heels',
    manufacturerId: 'forme-footwear',
    image: '/images/strap.jpg',
    images: ['/images/strap.jpg'],
    tag: 'newArrival',
    tone: '#a82d34',
    demo: true,
  },
];
export const categoryName = (locale: Locale, id: Category) =>
  t(locale, categories.find((c) => c.id === id)!.key);
export const productName = (locale: Locale, p: Product) =>
  p.name?.[locale] || `${p.series} · ${categoryName(locale, p.category)}`;
export const supplierFor = (p: Product) => manufacturers.find((m) => m.id === p.manufacturerId)!;

export interface Article {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
  intro: string;
  paragraphs: string[];
}
export const articles: Article[] = [
  {
    id: 'a-better-sourcing-brief',
    title: 'A better collection starts with a better brief.',
    category: 'SOURCING NOTES',
    image: '/images/heels.jpg',
    date: '2026-12-01',
    intro: 'The details to share before your first conversation with a footwear manufacturer.',
    paragraphs: [
      'Start with the customer and the intended market. Describe the occasion, silhouette, price positioning and reference styles. Reference images communicate a direction; they do not establish permission to copy another brand’s design.',
      'Include estimated order quantity, size range and color options. Ask the supplier whether the minimum applies per style, per color or across the total order. Do not assume a factory can meet a volume or schedule until it confirms your specific request.',
      'Agree the next step: a material review, a development sample or a formal quotation. Keep the approved brief and sample version together so everyone is discussing the same specification.',
    ],
  },
  {
    id: 'from-concept-to-sample',
    title: 'From an idea to a sample you can hold.',
    category: 'PRODUCT DEVELOPMENT',
    image: '/images/flats.jpg',
    date: '2026-12-01',
    intro: 'A practical look at the conversations behind a new footwear collection.',
    paragraphs: [
      'OEM and ODM describe different starting points for cooperation. In an OEM discussion, the buyer typically provides a design or technical specification. In an ODM discussion, the supplier may offer development support or existing design directions. Confirm what each supplier actually provides.',
      'Before sampling, discuss the last, upper, lining, sole, heel and intended fit. Request swatches when color or texture is critical. Photography alone cannot establish a material composition or performance characteristic.',
      'Review fit, construction and finish against your agreed brief. Record changes clearly and obtain the supplier’s confirmation of sampling cost, timing and production feasibility before moving forward.',
    ],
  },
  {
    id: 'building-supplier-relationships',
    title: 'Good sourcing is built on clear conversations.',
    category: 'BUYER GUIDE',
    image: '/images/detail.jpg',
    date: '2026-12-01',
    intro: 'What to confirm when choosing a new manufacturing partner.',
    paragraphs: [
      'Verify the legal entity and the production location behind a supplier profile. Ask which steps are performed in-house and which are handled by partners. A regional presence alone does not establish ownership of a factory.',
      'Ask for documents relevant to your product and destination market. Certificates and audits have a scope and an expiry date; they should not be read as a universal guarantee of every product a supplier offers.',
      'Set a named contact, a response schedule and a shared record of the latest agreed specifications. Clarify sampling, inspection, payment and delivery terms with the responsible business before placing an order.',
    ],
  },
];

export const site = {
  name: 'Huidong Shoes Global',
  email: import.meta.env?.VITE_CONTACT_EMAIL || '',
  operator: import.meta.env?.VITE_OPERATOR_NAME || '',
  preview:
    products.some((p) => p.demo) || manufacturers.some((m) => m.demo) || brands.some((b) => b.demo),
};
