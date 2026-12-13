export interface GlossaryEntry {
  readonly id: string;
  readonly term: string;
  readonly aliases?: readonly string[];
  readonly short: string;
  readonly category: string;
}

/**
 * Curated build-time glossary for Indian investing & personal finance.
 * Matched deterministically at build time for inline popovers (no runtime AI).
 */
export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'nav',
    term: 'NAV',
    aliases: ['net asset value'],
    short:
      'Net Asset Value: the market value of a mutual fund scheme’s portfolio minus liabilities, divided by total units in issue. Calculated once daily after market close.',
    category: 'Mutual funds',
  },
  {
    id: 'amc',
    term: 'AMC',
    aliases: ['asset management company'],
    short:
      'Asset Management Company: the SEBI-registered firm that runs mutual fund schemes and employs fund managers. Securities sit with a separate custodian, not on the AMC’s balance sheet.',
    category: 'Mutual funds',
  },
  {
    id: 'rta',
    term: 'RTA',
    short:
      'Registrar and Transfer Agent (such as CAMS or KFintech): keeps official unit-holder folio records and processes mutual fund purchases, switches and redemptions.',
    category: 'Mutual funds',
  },
  {
    id: 'sebi',
    term: 'SEBI',
    short:
      'Securities and Exchange Board of India: the statutory regulator for Indian securities markets, mutual funds, stockbrokers, exchanges and registered investment advisers.',
    category: 'Regulation',
  },
  {
    id: 'amfi',
    term: 'AMFI',
    short:
      'Association of Mutual Funds in India: the industry body that publishes daily NAVs, monthly SIP/AUM data and registers mutual fund distributors (ARN holders).',
    category: 'Mutual funds',
  },
  {
    id: 'sip',
    term: 'SIP',
    aliases: ['systematic investment plan'],
    short:
      'Systematic Investment Plan: an automated instruction to invest a fixed amount in a mutual fund on a set schedule (usually monthly), buying more units when NAV is lower.',
    category: 'Mutual funds',
  },
  {
    id: 'xirr',
    term: 'XIRR',
    short:
      'Extended Internal Rate of Return: the annualised return rate for irregular cash flows on specific dates. The standard way to measure SIP and multi-purchase portfolio returns.',
    category: 'Returns & maths',
  },
  {
    id: 'cagr',
    term: 'CAGR',
    short:
      'Compound Annual Growth Rate: the steady yearly growth rate that turns a single starting amount into an ending value over a period. Use XIRR instead when cash flows happen on multiple dates.',
    category: 'Returns & maths',
  },
  {
    id: 'cas',
    term: 'CAS',
    aliases: ['Consolidated Account Statement'],
    short:
      'Consolidated Account Statement: a single free statement from CAMS/KFintech or NSDL/CDSL listing all mutual fund folios and transactions linked to your PAN.',
    category: 'Tracking',
  },
  {
    id: 'expense-ratio',
    term: 'expense ratio',
    aliases: ['TER', 'base expense ratio'],
    short:
      'The yearly percentage of a mutual fund’s assets deducted to pay management, administration and (in regular plans) distributor trail commissions. Reflected inside the daily NAV.',
    category: 'Mutual funds',
  },
  {
    id: 'trail-commission',
    term: 'trail commission',
    short:
      'An ongoing yearly percentage paid from a regular mutual fund plan’s assets to the distributor for as long as the investor stays invested.',
    category: 'Mutual funds',
  },
  {
    id: 'idcw',
    term: 'IDCW',
    short:
      'Income Distribution cum Capital Withdrawal (formerly called dividend option): pays money out of the fund’s NAV to your bank account, taxed at your slab rate in the year received.',
    category: 'Mutual funds',
  },
  {
    id: 'elss',
    term: 'ELSS',
    short:
      'Equity Linked Savings Scheme: a diversified equity mutual fund (minimum 80% equity) with a mandatory 3-year lock-in per instalment, eligible for old-regime tax deduction.',
    category: 'Mutual funds',
  },
  {
    id: 'etf',
    term: 'ETF',
    aliases: ['Exchange Traded Fund'],
    short:
      'Exchange Traded Fund: a pooled fund (usually tracking an index or commodity like gold) whose units trade live on stock exchanges through a demat and trading account.',
    category: 'Mutual funds',
  },
  {
    id: 'sgb',
    term: 'SGB',
    aliases: ['Sovereign Gold Bond', 'Sovereign Gold Bonds'],
    short:
      'Sovereign Gold Bond: government securities denominated in grams of gold issued by RBI with an 8-year term and 2.5% yearly interest on issue price. No new tranches since Feb 2024.',
    category: 'Gold',
  },
  {
    id: 'egr',
    term: 'EGR',
    aliases: ['Electronic Gold Receipt', 'Electronic Gold Receipts'],
    short:
      'Electronic Gold Receipt: SEBI-regulated exchange-traded securities backed by vaulted physical gold that can be traded or converted to metal.',
    category: 'Gold',
  },
  {
    id: 'huid',
    term: 'HUID',
    short:
      'Hallmark Unique Identification: a 6-character alphanumeric code stamped on BIS-hallmarked gold jewellery that can be verified in the BIS Care app.',
    category: 'Gold',
  },
  {
    id: 'nbfc-p2p',
    term: 'NBFC-P2P',
    short:
      'Non-Banking Financial Company – Peer to Peer Lending Platform: an RBI-registered intermediary that matches lenders and borrowers through bank-trustee escrow accounts without taking credit risk.',
    category: 'Alternatives',
  },
  {
    id: 'npa',
    term: 'NPA',
    aliases: ['NPAs'],
    short:
      'Non-Performing Asset: a loan whose principal or interest payment is overdue beyond the regulatory threshold (typically 90 days).',
    category: 'Credit & risk',
  },
  {
    id: 'dicgc',
    term: 'DICGC',
    short:
      'Deposit Insurance and Credit Guarantee Corporation: an RBI subsidiary insuring bank deposits up to Rs 5 lakh per depositor per bank (principal and interest combined). Does not cover mutual funds or P2P.',
    category: 'Banking & safety',
  },
  {
    id: 'ria',
    term: 'RIA',
    short:
      'Registered Investment Adviser: an individual or entity registered with SEBI to provide fee-only investment advice without earning product commissions from the same client.',
    category: 'Regulation',
  },
  {
    id: 'arn',
    term: 'ARN',
    short:
      'AMFI Registration Number: the identifier issued to mutual fund distributors who sell regular plans and earn trail commissions.',
    category: 'Regulation',
  },
  {
    id: 'rupee-cost-averaging',
    term: 'rupee cost averaging',
    short:
      'The arithmetic effect of investing a fixed rupee sum regularly: the same amount buys more units when NAVs fall and fewer when NAVs rise, keeping average unit cost at or below the simple price average.',
    category: 'Returns & maths',
  },
  {
    id: 'tracking-difference',
    term: 'tracking difference',
    short:
      'The actual return gap between an index fund or ETF and its benchmark index over a period, reflecting expenses, cash drag and rebalancing costs.',
    category: 'Mutual funds',
  },
  {
    id: 'rbi',
    term: 'RBI',
    short:
      'Reserve Bank of India: India’s central bank, regulating commercial banks, NBFCs (including NBFC-P2P), payment systems and government securities.',
    category: 'Regulation',
  },
];

const GLOSSARY_BY_ID = new Map(GLOSSARY.map((entry) => [entry.id, entry]));

export function getGlossaryEntry(id: string): GlossaryEntry | undefined {
  return GLOSSARY_BY_ID.get(id);
}

/** Lookup map of lowercase phrase -> entry, sorted longest-first for deterministic matching. */
export function buildGlossaryMatchers(): readonly { phrase: string; regex: RegExp; entry: GlossaryEntry }[] {
  const pairs: { phrase: string; entry: GlossaryEntry }[] = [];
  for (const entry of GLOSSARY) {
    pairs.push({ phrase: entry.term, entry });
    for (const alias of entry.aliases ?? []) {
      pairs.push({ phrase: alias, entry });
    }
  }
  pairs.sort((a, b) => b.phrase.length - a.phrase.length);
  return pairs.map(({ phrase, entry }) => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const isAllCaps = /^[A-Z0-9-]+$/.test(phrase) && /[A-Z]/.test(phrase);
    return {
      phrase,
      // Match all-caps acronyms case-sensitively so "sip" does not accidentally highlight unrelated text,
      // and multi-word phrases case-insensitively on word boundaries.
      regex: new RegExp(`\\b(${escaped})\\b`, isAllCaps ? '' : 'i'),
      entry,
    };
  });
}
