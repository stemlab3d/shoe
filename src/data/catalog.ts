import { t, type Locale, type TranslationKey } from '../i18n';
import { geoArticles } from './geo-articles';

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

// Public discovery never mixes demonstration records into an approved collection.
// Until approved records exist, the dedicated catalogue remains a labelled preview.
export const publishedManufacturers = (locale: Locale) =>
  manufacturers.filter((m) => !m.demo && Boolean(m.description?.[locale]?.trim()));
export const publishedBrands = (locale: Locale) =>
  brands.filter(
    (b) =>
      !b.demo &&
      Boolean(b.description?.[locale]?.trim()) &&
      publishedManufacturers(locale).some((m) => m.id === b.manufacturerId),
  );
export const publishedProducts = (locale: Locale) =>
  products.filter(
    (p) =>
      !p.demo &&
      Boolean(p.name?.[locale]?.trim()) &&
      Boolean(p.description?.[locale]?.trim()) &&
      publishedManufacturers(locale).some((m) => m.id === p.manufacturerId) &&
      (!p.brandId ||
        publishedBrands(locale).some(
          (b) => b.id === p.brandId && b.manufacturerId === p.manufacturerId,
        )),
  );
const hasApprovedRecords = () =>
  manufacturers.some((m) => !m.demo) ||
  products.some((p) => !p.demo) ||
  brands.some((b) => !b.demo);
export const catalogueManufacturers = (locale: Locale) =>
  hasApprovedRecords() ? publishedManufacturers(locale) : manufacturers;
export const catalogueProducts = (locale: Locale) =>
  hasApprovedRecords() ? publishedProducts(locale) : products;
export const catalogueBrands = (locale: Locale) =>
  hasApprovedRecords() ? publishedBrands(locale) : brands;

export interface Article {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
  intro: string;
  paragraphs: string[];
  approved?: boolean;
  updatedAt?: string;
  author?: string;
  sections?: { heading: string; body: string; items?: string[] }[];
  faq?: { question: string; answer: string }[];
  sources?: { title: string; url: string; note?: string }[];
  relatedLinks?: { label: string; url: string; kind: 'manufacturer' | 'product' | 'industry' }[];
}
const legacyArticles: Article[] = [
  {
    id: 'a-better-sourcing-brief',
    title: 'How to prepare a women’s footwear sourcing brief for Huidong suppliers',
    category: 'SOURCING NOTES',
    image: '/images/heels.jpg',
    date: '2026-12-01',
    intro:
      'A useful footwear sourcing brief states the target market, shoe type, expected quantities, size range, design references and delivery needs. Share these details before asking a supplier to confirm feasibility or quote.',
    approved: true,
    updatedAt: '2026-12-02',
    author: 'Huidong Shoes Global editorial team',
    paragraphs: [
      'Start with the customer and the intended market. Describe the occasion, silhouette, price positioning and reference styles. Reference images communicate a direction; they do not establish permission to copy another brand’s design.',
      'Include estimated order quantity, size range and color options. Ask the supplier whether the minimum applies per style, per color or across the total order. Do not assume a factory can meet a volume or schedule until it confirms your specific request.',
      'Agree the next step: a material review, a development sample or a formal quotation. Keep the approved brief and sample version together so everyone is discussing the same specification.',
    ],
    sections: [
      {
        heading: 'What information should the first inquiry contain?',
        body: 'The following checklist makes it easier for a supplier to assess the request. These are preparation steps, not a claim that every supplier offers every option.',
        items: [
          'Buyer company, destination market and a reliable contact.',
          'Shoe category, intended use, reference images and any design rights or restrictions.',
          'Expected order quantity, number of colours and size distribution.',
          'Required upper, lining, sole and packaging details, or questions still to be resolved.',
          'Target delivery window and whether the first step is design review, sampling or quotation.',
        ],
      },
      {
        heading: 'How should MOQ and pricing be compared?',
        body: 'Ask whether the minimum order quantity applies per style, colour, size run or total order. Compare quotations only when the material, construction, quantity, packaging, delivery terms and validity period are clear. A lower unit price alone does not establish that two offers are equivalent.',
      },
      {
        heading: 'What happens after the first reply?',
        body: 'Record the named supplier, unresolved questions and next action. Ask the responsible business to confirm the specification and sample terms in writing. Keep the initial brief separate from later revisions so changes can be reviewed against a known version.',
      },
    ],
    faq: [
      {
        question: 'Can I request a quote before knowing every material?',
        answer:
          'Yes. Identify the unknowns and ask for options. Treat any early price as conditional until the specification and commercial terms are confirmed.',
      },
      {
        question: 'Is there one minimum order quantity for all Huidong factories?',
        answer:
          'No uniform MOQ is stated by this portal. Obtain a current, product-specific minimum from the actual supplier, including how colours and sizes affect it.',
      },
    ],
  },
  {
    id: 'from-concept-to-sample',
    title: 'OEM vs ODM women’s shoes: choosing a development and sampling approach',
    category: 'PRODUCT DEVELOPMENT',
    image: '/images/flats.jpg',
    date: '2026-12-01',
    intro:
      'OEM generally starts from the buyer’s design or specification, while ODM may include supplier-led design and development. Confirm the actual scope, design rights, sample costs and approval steps with each footwear supplier.',
    approved: true,
    updatedAt: '2026-12-02',
    author: 'Huidong Shoes Global editorial team',
    paragraphs: [
      'OEM and ODM describe different starting points for cooperation. In an OEM discussion, the buyer typically provides a design or technical specification. In an ODM discussion, the supplier may offer development support or existing design directions. Confirm what each supplier actually provides.',
      'Before sampling, discuss the last, upper, lining, sole, heel and intended fit. Request swatches when color or texture is critical. Photography alone cannot establish a material composition or performance characteristic.',
      'Review fit, construction and finish against your agreed brief. Record changes clearly and obtain the supplier’s confirmation of sampling cost, timing and production feasibility before moving forward.',
    ],
    sections: [
      {
        heading: 'Compare the starting point, not just the label',
        body: 'For an OEM project, identify which technical drawings, patterns or specifications the buyer supplies. For an ODM project, identify which development work the supplier undertakes. In either case, ask who owns the design, lasts, tooling and files, and whether any exclusivity has been agreed.',
      },
      {
        heading: 'Agree a sample specification',
        body: 'A sample should answer a defined set of questions before production is discussed.',
        items: [
          'Confirm the intended fit and the supplier’s size chart.',
          'Record upper, lining, outsole, heel and fastening requirements.',
          'Specify colours, branding placement, labelling and packaging.',
          'Agree the sample fee, revision process and expected timing in writing.',
          'Identify which tests or destination-market requirements need separate evidence.',
        ],
      },
      {
        heading: 'Approve a version before moving forward',
        body: 'Photograph and record the sample version, inspect it against the agreed requirements and list any unresolved changes. Supplier approval of a sample does not replace the buyer’s checks for destination-market requirements. Production price, lead time and acceptance terms still need explicit confirmation.',
      },
    ],
    faq: [
      {
        question: 'Does ODM automatically include exclusive rights?',
        answer:
          'No. Ask the supplier to define ownership, permitted use and exclusivity in the agreement. The service label alone does not establish those rights.',
      },
      {
        question: 'Can a product photograph prove its material?',
        answer:
          'A photograph can illustrate appearance, but material composition, construction and performance require supplier specifications and any relevant supporting evidence.',
      },
    ],
  },
  {
    id: 'building-supplier-relationships',
    title: 'How to check a women’s footwear supplier before requesting production',
    category: 'BUYER GUIDE',
    image: '/images/detail.jpg',
    date: '2026-12-01',
    intro:
      'Check the supplier’s legal identity, actual production location, product scope, authorised contact and supporting documents. Then agree sampling, inspection and commercial terms for the specific order.',
    approved: true,
    updatedAt: '2026-12-02',
    author: 'Huidong Shoes Global editorial team',
    paragraphs: [
      'Verify the legal entity and the production location behind a supplier profile. Ask which steps are performed in-house and which are handled by partners. A regional presence alone does not establish ownership of a factory.',
      'Ask for documents relevant to your product and destination market. Certificates and audits have a scope and an expiry date; they should not be read as a universal guarantee of every product a supplier offers.',
      'Set a named contact, a response schedule and a shared record of the latest agreed specifications. Clarify sampling, inspection, payment and delivery terms with the responsible business before placing an order.',
    ],
    sections: [
      {
        heading: 'Confirm who will supply the goods',
        body: 'Compare the company name, registered details, quotation issuer and contact information. Ask whether the business manufactures, trades or coordinates partner factories. If a supplier refers to a Huidong production base, ask for its location and relationship to the contracting business.',
      },
      {
        heading: 'Request evidence relevant to your product',
        body: 'Use a focused checklist rather than collecting unrelated badges.',
        items: [
          'A current company profile and a named authorised business contact.',
          'Product-specific specifications and examples that the supplier has permission to show.',
          'An explanation of in-house and subcontracted manufacturing steps.',
          'The issuing body, scope and date of any relevant audit, certificate or test report.',
          'A clear process for sampling, inspection, changes and complaints.',
        ],
      },
      {
        heading: 'Separate assessment from commercial agreement',
        body: 'A listing on an industry website is not a guarantee of quality or performance. Assess the specific product and supplier, then agree price, payment, inspection, delivery and handling of non-conforming goods. Keep signed or otherwise confirmed versions of the applicable documents.',
      },
    ],
    faq: [
      {
        question: 'Does a certificate cover every item in a supplier’s catalogue?',
        answer:
          'Not necessarily. Check the named entity, product or material scope, issue date and expiry where applicable. Ask the issuer or an appropriate specialist when the scope is unclear.',
      },
      {
        question: 'Are the demonstration businesses on this website verified suppliers?',
        answer:
          'No. Records labelled as demonstrations show how the catalogue works. They are not verified businesses or offers to supply goods.',
      },
    ],
  },
];

export const articles: Article[] = [...geoArticles, ...legacyArticles];

export const site = {
  name: 'Huidong Shoes Global',
  email: import.meta.env?.VITE_CONTACT_EMAIL || '',
  operator: import.meta.env?.VITE_OPERATOR_NAME || '',
  preview:
    products.some((p) => p.demo) || manufacturers.some((m) => m.demo) || brands.some((b) => b.demo),
};
