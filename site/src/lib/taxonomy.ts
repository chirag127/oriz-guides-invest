export interface SubcategoryDef {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
}

export interface CategoryDef {
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly subcategories: readonly SubcategoryDef[];
}

export const HUB_SLUG = 'invest';
export const BASE_PATH = '/blog/invest';
export const POSTS_PER_PAGE = 12;

export const CATEGORIES: readonly CategoryDef[] = [
  {
    slug: 'planning',
    title: 'Financial planning and FIRE',
    shortTitle: 'Planning & FIRE',
    description:
      'Goal-based asset allocation, emergency funds, household money systems, FIRE maths and choosing a fee-only adviser.',
    subcategories: [
      {
        slug: 'goals-and-asset-allocation',
        title: 'Goals and asset allocation',
        description: 'Matching equity, debt and gold mixes to goal timelines and risk capacity.',
      },
      {
        slug: 'fire',
        title: 'FIRE',
        description: 'Financial independence numbers, safe withdrawal rates and India inflation assumptions.',
      },
      {
        slug: 'emergency-fund',
        title: 'Emergency fund',
        description: 'Sizing and parking an emergency reserve across bank deposits and liquid funds.',
      },
      {
        slug: 'household-money-system',
        title: 'Household money system',
        description: 'Automating cash flows, joint budgeting and tracking net worth cleanly.',
      },
      {
        slug: 'choosing-an-adviser',
        title: 'Choosing an adviser',
        description: 'SEBI-registered investment advisers (RIAs), fee models and checking credentials.',
      },
      {
        slug: 'estate-ready-finances',
        title: 'Estate-ready finances',
        description: 'Nominations, wills, asset inventories and making accounts easy for family to locate.',
      },
      {
        slug: 'kids-and-family-goals',
        title: 'Kids and family goals',
        description: 'Planning for education costs, marriage expenses and dependent parents.',
      },
    ],
  },
  {
    slug: 'mutual-funds',
    title: 'Mutual funds, index funds and ETFs',
    shortTitle: 'Mutual Funds',
    description:
      'SEBI fund categories, direct vs regular plans, SIP arithmetic, debt funds, CAS tracking and portfolio rebalancing.',
    subcategories: [
      {
        slug: 'fund-categories',
        title: 'Fund categories',
        description: 'How SEBI classifies equity, debt, hybrid and solution-oriented schemes.',
      },
      {
        slug: 'index-funds-and-etfs',
        title: 'Index funds and ETFs',
        description: 'Tracking error, tracking difference, liquidity and passive core portfolios.',
      },
      {
        slug: 'costs-direct-vs-regular',
        title: 'Costs: direct vs regular',
        description: 'Expense ratios, trail commissions, SEBI 2026 cost rules and tax-aware switching.',
      },
      {
        slug: 'sip-and-portfolio-review',
        title: 'SIP and portfolio review',
        description: 'SIP maths, step-ups, crash behaviour and rule-based rebalancing.',
      },
      {
        slug: 'cas-and-xirr',
        title: 'CAS and XIRR',
        description: 'Reading Consolidated Account Statements and measuring real investor returns with XIRR.',
      },
      {
        slug: 'debt-and-liquid-funds',
        title: 'Debt and liquid funds',
        description: 'Duration risk, credit risk, liquid vs arbitrage funds and debt taxation.',
      },
      {
        slug: 'sif-pms-aif',
        title: 'SIF, PMS and AIF',
        description:
          'Specialised Investment Funds, Portfolio Management Services and Alternative Investment Funds.',
      },
      {
        slug: 'mf-rules-and-updates',
        title: 'MF rules and updates',
        description: 'SEBI circulars, disclosure norms, nomination rules and industry changes.',
      },
    ],
  },
  {
    slug: 'stocks',
    title: 'Stocks and markets',
    shortTitle: 'Stocks & Markets',
    description:
      'Education-only guides on demat accounts, reading company filings, corporate actions, F&O rules and market red flags.',
    subcategories: [
      {
        slug: 'demat-brokers-and-protection',
        title: 'Demat, brokers and protection',
        description: 'How CDSL/NSDL demat accounts, ASBA/UPI blocking and broker safeguards work.',
      },
      {
        slug: 'reading-companies',
        title: 'Reading companies',
        description: 'Annual reports, cash flow statements, governance checks and key ratios.',
      },
      {
        slug: 'ipos-buybacks-and-corporate-actions',
        title: 'IPOs, buybacks and corporate actions',
        description: 'DRHP reading, allotment rules, splits, bonuses, dividends and buyback mechanics.',
      },
      {
        slug: 'derivatives-fno',
        title: 'Derivatives and F&O',
        description: 'Contract mechanics, margin rules and SEBI retail F&O loss studies (no tips).',
      },
      {
        slug: 'algo-trading-and-apis',
        title: 'Algo trading and APIs',
        description: 'SEBI retail algo rules, broker API basics and backtesting pitfalls.',
      },
      {
        slug: 'market-scams-and-red-flags',
        title: 'Market scams and red flags',
        description: 'Pump-and-dump schemes, fake trading apps and verifying SEBI registration.',
      },
    ],
  },
  {
    slug: 'gold-and-alternatives',
    title: 'Gold, silver, bonds and alternatives',
    shortTitle: 'Gold & Alternatives',
    description:
      'Comparing gold ETFs, SGBs, jewellery and digital gold, plus silver, bonds, REITs, InvITs and RBI-regulated P2P lending.',
    subcategories: [
      {
        slug: 'gold',
        title: 'Gold',
        description:
          'Gold ETFs, gold funds, existing SGBs, EGRs, hallmarked jewellery and digital gold cautions.',
      },
      {
        slug: 'silver',
        title: 'Silver',
        description: 'Silver ETFs, FoFs, volatility and industrial demand vs gold.',
      },
      {
        slug: 'bonds-and-gsecs',
        title: 'Bonds and G-Secs',
        description: 'RBI Retail Direct, T-bills, G-Secs, SDLs, corporate bonds and yield-to-maturity.',
      },
      {
        slug: 'reits-and-invits',
        title: 'REITs and InvITs',
        description: 'Listed real estate and infrastructure trusts, distributions and tax treatment.',
      },
      {
        slug: 'p2p-lending',
        title: 'P2P lending',
        description: 'RBI NBFC-P2P rules, exposure caps, default math and why P2P is not a deposit.',
      },
      {
        slug: 'unlisted-and-pre-ipo',
        title: 'Unlisted and pre-IPO',
        description: 'Liquidity risk, lock-in rules, pricing opacity and tax on unlisted shares.',
      },
    ],
  },
  {
    slug: 'retirement-and-savings',
    title: 'Retirement products and small savings',
    shortTitle: 'Retirement & Savings',
    description:
      'NPS, EPF, VPF, PPF, post office small savings schemes, government pensions, annuities and retirement income.',
    subcategories: [
      {
        slug: 'nps',
        title: 'NPS',
        description: 'Tier 1 and Tier 2 accounts, asset classes, exit rules and corporate NPS.',
      },
      {
        slug: 'epf-and-vpf',
        title: 'EPF and VPF',
        description: 'EPFO rules, interest calculation, UAN transfers and taxable contribution limits.',
      },
      {
        slug: 'ppf',
        title: 'PPF',
        description: 'Public Provident Fund rules, 5-year extensions, partial withdrawals and timing.',
      },
      {
        slug: 'small-savings-schemes',
        title: 'Small savings schemes',
        description: 'SSY, NSC, KVP, POMIS and quarterly Government of India rate resets.',
      },
      {
        slug: 'ups-and-government-pensions',
        title: 'UPS and government pensions',
        description: 'Unified Pension Scheme vs NPS for central and state employees.',
      },
      {
        slug: 'annuities-and-swp',
        title: 'Annuities and SWP',
        description: 'Comparing guaranteed annuities with systematic withdrawal plans and bucket strategies.',
      },
      {
        slug: 'senior-citizen-income',
        title: 'Senior citizen income',
        description: 'SCSS limits, interest payout schedules and balancing safety with inflation.',
      },
    ],
  },
  {
    slug: 'global-investing',
    title: 'Global investing, LRS and NRI money',
    shortTitle: 'Global & NRI',
    description:
      'Investing abroad under RBI LRS, GIFT City, RSU/ESPP equity, NRI portfolios, UCITS ETFs and cross-border accounts.',
    subcategories: [
      {
        slug: 'lrs-and-us-stocks',
        title: 'LRS and US stocks',
        description: 'RBI Liberalised Remittance Scheme limits, remittance costs and international ETFs.',
      },
      {
        slug: 'gift-city-and-ifsc',
        title: 'GIFT City and IFSC',
        description: 'IFSCA-regulated funds, USD deposits and outbound routes from GIFT City.',
      },
      {
        slug: 'rsu-and-espp',
        title: 'RSU and ESPP',
        description: 'Managing concentration risk, vesting schedules and sell-to-cover mechanics.',
      },
      {
        slug: 'nri-accounts-and-investing',
        title: 'NRI accounts and investing',
        description: 'PIS vs non-PIS demat, mutual fund AMC restrictions and repatriation rules.',
      },
      {
        slug: 'moving-abroad-and-returning',
        title: 'Moving abroad and returning',
        description: 'Redesignating demat and MF folios when residency changes.',
      },
      {
        slug: 'us-estate-tax-and-ucits',
        title: 'US estate tax and UCITS',
        description: 'The USD 60,000 non-resident estate tax threshold and Ireland-domiciled UCITS ETFs.',
      },
      {
        slug: 'india-vs-world-accounts',
        title: 'India vs world accounts',
        description: 'Comparing Indian wrappers with US 401(k)/IRA, UK ISA/SIPP and EU UCITS.',
      },
    ],
  },
  {
    slug: 'crypto',
    title: 'Crypto and Web3 (education only)',
    shortTitle: 'Crypto (Education)',
    description:
      'Education-only guides on how blockchains work, VDA reporting boundaries, custody risks and spotting crypto scams.',
    subcategories: [
      {
        slug: 'how-crypto-works',
        title: 'How crypto works',
        description: 'Ledgers, consensus, wallets, keys and gas fees explained plainly.',
      },
      {
        slug: 'vda-tax-and-reporting',
        title: 'VDA tax and reporting',
        description: 'High-level VDA rule summary with links to the Tax hub for computation.',
      },
      {
        slug: 'global-crypto-rules',
        title: 'Global crypto rules',
        description: 'How India FIU-IND, EU MiCA, US SEC/CFTC and UK FCA treat digital assets.',
      },
      {
        slug: 'stablecoins-and-cbdc',
        title: 'Stablecoins and CBDC',
        description: 'Reserve models, de-pegging risks and RBI Digital Rupee (e-Rupee).',
      },
      {
        slug: 'custody-and-security',
        title: 'Custody and security',
        description: 'Exchange counterparty risk, self-custody seed phrases and hardware wallets.',
      },
      {
        slug: 'crypto-scams',
        title: 'Crypto scams',
        description: 'Pig-butchering, fake airdrops, wallet drainers and recovery fraud.',
      },
    ],
  },
  {
    slug: 'investor-toolkit',
    title: 'Investor toolkit, data and protection',
    shortTitle: 'Investor Toolkit',
    description:
      'How to use Oriz investing calculators, official AMFI/RBI rate datasets, KYC/nomination upkeep and filing complaints.',
    subcategories: [
      {
        slug: 'calculators-explained',
        title: 'Calculators explained',
        description: 'Formulas and assumptions behind SIP, XIRR, SWP, PPF and rebalancing tools.',
      },
      {
        slug: 'nav-and-rates-data',
        title: 'NAV and rates data',
        description: 'Using official AMFI NAV history and small savings rate tables.',
      },
      {
        slug: 'kyc-nomination-and-transmission',
        title: 'KYC, nomination and transmission',
        description: 'KRA KYC status, CKYC, adding nominees and transmitting units after death.',
      },
      {
        slug: 'complaints-and-investor-protection',
        title: 'Complaints and investor protection',
        description: 'SEBI SCORES 2.0, SMART ODR, RBI CMS and escalating unresolved disputes.',
      },
      {
        slug: 'finfluencer-and-tip-red-flags',
        title: 'Finfluencer and tip red flags',
        description: 'SEBI finfluencer rules, verifying RIA/RA numbers and spotting conflicts of interest.',
      },
    ],
  },
];

const CATEGORY_MAP = new Map(CATEGORIES.map((category) => [category.slug, category]));

export function getCategory(slug: string): CategoryDef | undefined {
  return CATEGORY_MAP.get(slug);
}

export function getSubcategory(categorySlug: string, subcategorySlug: string): SubcategoryDef | undefined {
  return CATEGORY_MAP.get(categorySlug)?.subcategories.find((sub) => sub.slug === subcategorySlug);
}

export function isCategorySlug(slug: string): boolean {
  return CATEGORY_MAP.has(slug);
}
