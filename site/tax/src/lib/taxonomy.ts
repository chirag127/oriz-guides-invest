// The tax hub's categories and subcategories (16-hub taxonomy research, 2026-12-10, accepted in grill round 20).
// Content files live at content/<category>/<subcategory>/<slug>.mdx. This file is the single source for the
// sidebar, listing pages, breadcrumbs and the frontmatter check.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  /** Short label for the sidebar and breadcrumbs. */
  readonly short: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

export const HUB = {
  slug: 'tax',
  name: 'Oriz Tax',
  title: 'Tax',
  basePath: '/blog/tax',
  url: 'https://oriz.in/blog/tax/',
  tagline: 'Plain guides to Indian income tax, capital gains, TDS, ITR filing, NRI tax and GST.',
  description:
    'Free, sourced guides to Indian tax under the Income-tax Act 2025: both regimes, capital gains, TDS and TCS, ITR filing, NRI residency, GST for individuals and how India compares with other countries.',
  author: 'Chirag Singhal',
} as const;

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'income-tax',
    title: 'Income tax: regimes, slabs and salary',
    short: 'Income tax',
    description:
      'The Income-tax Act 2025, the new and old regimes, the rebate, salary deductions, house property and high-earner rules.',
    subcategories: [
      { slug: 'new-act-2025', title: 'The new Act 2025' },
      { slug: 'regimes-and-slabs', title: 'Regimes and slabs' },
      { slug: 'rebate-and-marginal-relief', title: 'Rebate and marginal relief' },
      { slug: 'salary-and-perquisites', title: 'Salary and perquisites' },
      { slug: 'deductions-and-exemptions', title: 'Deductions and exemptions' },
      { slug: 'house-property', title: 'House property' },
      { slug: 'other-income-gifts-clubbing', title: 'Other income, gifts and clubbing' },
      { slug: 'surcharge-and-high-earners', title: 'Surcharge and high earners' },
    ],
  },
  {
    slug: 'capital-gains',
    title: 'Capital gains and investment tax',
    short: 'Capital gains',
    description:
      'Tax on shares, mutual funds, debt funds, gold, trading, foreign shares and crypto, with holding periods, set-off and grandfathering.',
    subcategories: [
      { slug: 'equity-and-equity-funds', title: 'Equity and equity funds' },
      { slug: 'grandfathering-2018', title: 'Grandfathering (2018)' },
      { slug: 'debt-and-specified-funds', title: 'Debt and specified funds' },
      { slug: 'gold-silver-and-sgb', title: 'Gold, silver and SGBs' },
      { slug: 'trading-fo-and-intraday', title: 'Trading, F&O and intraday' },
      { slug: 'foreign-shares-and-rsus', title: 'Foreign shares and RSUs' },
      { slug: 'losses-and-set-off', title: 'Losses and set-off' },
      { slug: 'crypto-vda-tax', title: 'Crypto (VDA) tax' },
    ],
  },
  {
    slug: 'tds-tcs',
    title: 'TDS, TCS and tax credits',
    short: 'TDS and TCS',
    description:
      'Tax deducted and collected at source, the new certificates (Form 130 and others), AIS reconciliation and how to claim credits.',
    subcategories: [
      { slug: 'tds-under-new-act', title: 'TDS under the new Act' },
      { slug: 'tcs-on-lrs-and-purchases', title: 'TCS on LRS and purchases' },
      { slug: 'form-130-and-tds-certificates', title: 'Form 130 and TDS certificates' },
      { slug: 'ais-tis-26as', title: 'AIS, TIS and Form 26AS' },
      { slug: 'form-15g-15h-and-lower-tds', title: 'Form 15G, 15H and lower TDS' },
      { slug: 'pan-aadhaar-and-higher-tds', title: 'PAN, Aadhaar and higher TDS' },
      { slug: 'tds-on-specific-payments', title: 'TDS on specific payments' },
    ],
  },
  {
    slug: 'itr-filing',
    title: 'ITR filing, refunds and notices',
    short: 'ITR filing',
    description:
      'Choosing an ITR form, due dates, advance tax, belated and updated returns, refunds, notices and appeals.',
    subcategories: [
      { slug: 'itr-forms-and-who-files', title: 'ITR forms and who files' },
      { slug: 'filing-walkthroughs', title: 'Filing walkthroughs' },
      { slug: 'due-dates-and-tax-calendar', title: 'Due dates and tax calendar' },
      { slug: 'advance-tax-and-interest', title: 'Advance tax and interest' },
      { slug: 'belated-revised-and-updated-returns', title: 'Belated, revised and updated returns' },
      { slug: 'e-verification-and-refunds', title: 'E-verification and refunds' },
      { slug: 'notices-and-scrutiny', title: 'Notices and scrutiny' },
      { slug: 'appeals-and-rectification', title: 'Appeals and rectification' },
    ],
  },
  {
    slug: 'nri-and-cross-border',
    title: 'NRI tax and residency',
    short: 'NRI and cross-border',
    description:
      'Residential status, RNOR, the year you leave or return, NRI income in India, treaties, foreign tax credit and foreign assets.',
    subcategories: [
      { slug: 'residential-status-tests', title: 'Residential status tests' },
      { slug: 'rnor-and-returning-to-india', title: 'RNOR and returning to India' },
      { slug: 'leaving-india-departure-year', title: 'Leaving India: the departure year' },
      { slug: 'nri-income-in-india', title: 'NRI income in India' },
      { slug: 'dtaa-trc-and-form-10f', title: 'DTAA, TRC and Form 10F (Form 41)' },
      { slug: 'foreign-tax-credit-for-residents', title: 'Foreign tax credit for residents' },
      { slug: 'foreign-assets-and-schedule-fa', title: 'Foreign assets and Schedule FA' },
      { slug: 'foreign-pensions-and-rsus-abroad', title: 'Foreign pensions and RSUs abroad' },
    ],
  },
  {
    slug: 'gst-for-individuals',
    title: 'GST for individuals',
    short: 'GST for individuals',
    description:
      'The GST you pay as a consumer: rates on everyday items and services, housing, reading an invoice and the freelancer threshold.',
    subcategories: [
      { slug: 'gst-rates-on-everyday-items', title: 'GST rates on everyday items' },
      { slug: 'gst-on-services-you-pay', title: 'GST on services you pay' },
      { slug: 'gst-on-housing-and-property', title: 'GST on housing and property' },
      { slug: 'reading-a-gst-invoice', title: 'Reading a GST invoice' },
      { slug: 'gst-for-freelancers-and-creators', title: 'GST for freelancers and creators' },
    ],
  },
  {
    slug: 'global-tax',
    title: 'Global tax and India vs the world',
    short: 'Global tax',
    description:
      'How India compares with the US, UK, Gulf and others on income tax, capital gains, VAT and filing, and what changes when you move abroad.',
    subcategories: [
      { slug: 'income-tax-by-country', title: 'Income tax by country' },
      { slug: 'capital-gains-by-country', title: 'Capital gains by country' },
      { slug: 'zero-and-low-tax-countries', title: 'Zero and low tax countries' },
      { slug: 'vat-and-gst-worldwide', title: 'VAT and GST worldwide' },
      { slug: 'moving-abroad-tax', title: 'Moving abroad: tax' },
      { slug: 'filing-systems-compared', title: 'Filing systems compared' },
      { slug: 'tax-data-and-rankings', title: 'Tax data and rankings' },
    ],
  },
];

const CATEGORY_BY_SLUG = new Map(CATEGORIES.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category | undefined {
  return CATEGORY_BY_SLUG.get(slug);
}

export function getSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return getCategory(categorySlug)?.subcategories.find((sub) => sub.slug === subSlug);
}

export function isValidPlacement(categorySlug: string, subSlug: string): boolean {
  return getSubcategory(categorySlug, subSlug) !== undefined;
}
