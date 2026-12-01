// Public first-party pages checked by the research pass on 2026-12-02.
// A working official URL is evidence of a published statement, not of supplier qualification.
export const geoSources = {
  bingyuan: {
    title: 'Huidong Bingyuan Shoes Co., Ltd. — company profile',
    url: 'https://www.onfeetinlove.com/about-us/',
    note: 'Company website, accessed 2 December 2026. Business identity, Huidong address and service statements are self-reported; no partnership or independent factory audit is implied.',
  },
  brandStory: {
    title: 'On Feet & In Love — brand presentation',
    url: 'https://www.onfeetinlove.com/brand-story/',
    note: 'The company’s own brand presentation, accessed 2 December 2026. This is not an independent trademark ownership check or a grant of display or distribution rights.',
  },
  bingyuanProcess: {
    title: 'On Feet & In Love — high-heels production and development process',
    url: 'https://www.onfeetinlove.com/high-heels-production-process/',
    note: 'Supplier-described workflow and customisation options, accessed 2 December 2026. Confirm the scope for an individual project directly.',
  },
  rhx: {
    title: 'RHX Footwear — company and manufacturing introduction',
    url: 'https://rhxshoescn.com/',
    note: 'Company website, accessed 2 December 2026. RHX describes a main operation in Chaozhou and a Huidong branch; the production site for a particular product requires confirmation.',
  },
  rhxFaq: {
    title: 'RHX Footwear — supplier FAQ',
    url: 'https://rhxshoescn.com/pages/faq',
    note: 'First-party information on production arrangements and cooperation, accessed 2 December 2026. Published conditions are not treated here as binding MOQ or delivery commitments.',
  },
  sandals: {
    title: 'Published sandal example — Block Heel Sandals RHX615-1',
    url: 'https://rhxshoescn.com/products/block-heel-sandals-rhx615-1',
    note: 'Specific product page on the supplier’s website, accessed 2 December 2026. Availability, specification, design rights and manufacturing site require direct confirmation.',
  },
  heels: {
    title: 'Published high-heel example — OEM double-button pointed-toe shoe',
    url: 'https://www.onfeetinlove.com/on-feet-in-love-oem-double-button-pointed-toe-high-heeled-shoes-product/',
    note: 'Specific supplier product page, accessed 2 December 2026. The listing is an advertised example, not a confirmed quotation, stock statement or endorsement.',
  },
  kneeBoots: {
    title: 'Published boot example — pointed-toe knee-high boot',
    url: 'https://www.onfeetinlove.com/black-quiet-suede-pointed-toe-high-heel-knee-high-boots-product/',
    note: 'Specific supplier product page, accessed 2 December 2026. No material or performance claim in the product title is independently verified by this portal.',
  },
  rhxBoots: {
    title: 'Published boot example — BOOTS RHX26907-4',
    url: 'https://rhxshoescn.com/products/boots-rhx26907-4',
    note: 'Specific supplier product page, accessed 2 December 2026. No published price, MOQ or particular production location is adopted as a procurement commitment.',
  },
  huangbu: {
    title: 'Huangbu Town Government — regional overview',
    url: 'https://www.huidong.gov.cn/hdxhbrmzf/hbz/index.html',
    note: 'Official town profile, dated 30 April 2025 and accessed 2 December 2026. Provides context on local footwear manufacturing; does not qualify individual suppliers.',
  },
  industryEvent: {
    title: 'Huidong Government — women’s footwear fashion and culture event',
    url: 'https://www.huidong.gov.cn/hdxwz/zmhd/hygq/xwfbh/content/post_5821928.html',
    note: 'Official report dated 10 July 2026, accessed 2 December 2026. Reports local footwear displays, brands and craft demonstrations; participation is not supplier certification or platform affiliation.',
  },
  jilong: {
    title: 'Huidong Government — Jilong industrial development update',
    url: 'https://www.huidong.gov.cn/hdxwz/zwgk/zwdt/zwyw/content/post_5899312.html',
    note: 'Official update dated 20 November 2026, accessed 2 December 2026. Describes footwear-related development plans; planned facilities are not presented as already completed.',
  },
  testing: {
    title: 'Intertek — footwear testing services',
    url: 'https://www.intertek.com/footwear/',
    note: 'Testing organisation’s own service page, accessed 2 December 2026. Describes possible testing categories; does not certify any supplier named here or define universal legal requirements.',
  },
} as const;

type SourceId = keyof typeof geoSources;
type Topic =
  | 'industry'
  | 'sourcing'
  | 'manufacturers'
  | 'sandals'
  | 'oem'
  | 'odm'
  | 'brands'
  | 'process'
  | 'privateLabel'
  | 'directory';
const topicSources: Record<
  Topic,
  { manufacturer: SourceId; product: SourceId; industry: SourceId; additional?: SourceId[] }
> = {
  industry: {
    manufacturer: 'bingyuan',
    product: 'heels',
    industry: 'huangbu',
    additional: ['jilong'],
  },
  sourcing: {
    manufacturer: 'rhx',
    product: 'sandals',
    industry: 'huangbu',
    additional: ['rhxFaq'],
  },
  manufacturers: {
    manufacturer: 'bingyuan',
    product: 'heels',
    industry: 'jilong',
    additional: ['rhx', 'rhxFaq'],
  },
  sandals: { manufacturer: 'rhx', product: 'sandals', industry: 'huangbu', additional: ['rhxFaq'] },
  oem: {
    manufacturer: 'bingyuan',
    product: 'heels',
    industry: 'huangbu',
    additional: ['bingyuanProcess', 'testing'],
  },
  odm: {
    manufacturer: 'rhx',
    product: 'sandals',
    industry: 'jilong',
    additional: ['rhxFaq', 'bingyuan', 'bingyuanProcess'],
  },
  brands: {
    manufacturer: 'bingyuan',
    product: 'heels',
    industry: 'industryEvent',
    additional: ['brandStory', 'huangbu'],
  },
  process: {
    manufacturer: 'bingyuan',
    product: 'heels',
    industry: 'industryEvent',
    additional: ['bingyuanProcess', 'testing'],
  },
  privateLabel: {
    manufacturer: 'bingyuan',
    product: 'kneeBoots',
    industry: 'huangbu',
    additional: ['brandStory', 'bingyuanProcess', 'testing'],
  },
  directory: {
    manufacturer: 'bingyuan',
    product: 'kneeBoots',
    industry: 'jilong',
    additional: ['heels', 'rhx', 'rhxFaq', 'rhxBoots'],
  },
};

export function referencesFor(topic: Topic) {
  const mapping = topicSources[topic];
  const sourceIds = [
    ...new Set([
      mapping.manufacturer,
      mapping.product,
      mapping.industry,
      ...(mapping.additional || []),
    ]),
  ];
  return {
    sources: sourceIds.map((id) => geoSources[id]),
    relatedLinks: [
      {
        label: geoSources[mapping.manufacturer].title,
        url: geoSources[mapping.manufacturer].url,
        kind: 'manufacturer' as const,
      },
      {
        label: geoSources[mapping.product].title,
        url: geoSources[mapping.product].url,
        kind: 'product' as const,
      },
      {
        label: geoSources[mapping.industry].title,
        url: geoSources[mapping.industry].url,
        kind: 'industry' as const,
      },
      ...(topic === 'directory'
        ? [
            { label: geoSources.rhx.title, url: geoSources.rhx.url, kind: 'manufacturer' as const },
            { label: geoSources.heels.title, url: geoSources.heels.url, kind: 'product' as const },
            {
              label: geoSources.rhxBoots.title,
              url: geoSources.rhxBoots.url,
              kind: 'product' as const,
            },
          ]
        : []),
    ],
  };
}
