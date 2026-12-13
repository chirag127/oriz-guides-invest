// Build-time glossary. The remark plugin in lib/remark-glossary.ts marks the first use of each term in a post,
// and components/mdx/Term.tsx shows the definition in a native popover (no JavaScript).
// Definitions are general and stable; numbers and section references match the posts in content/.

export interface GlossaryTerm {
  /** Stable id, used in element ids and on the glossary page. */
  readonly id: string;
  /** Display name on the glossary page. */
  readonly term: string;
  /** Exact spellings to mark in posts. Matched on word boundaries. */
  readonly match: readonly string[];
  /** Match without regard to case (for lowercase phrases such as "tax year"). Acronyms stay case-sensitive. */
  readonly ignoreCase?: boolean;
  readonly definition: string;
}

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: 'ais',
    term: 'AIS (annual information statement)',
    match: ['AIS'],
    definition:
      'The tax department’s record of income and transactions that others reported against your PAN. From tax year 2026-27 it is Form 168.',
  },
  {
    id: 'tis',
    term: 'TIS (taxpayer information summary)',
    match: ['TIS'],
    definition:
      'Category-wise totals that the department works out from your AIS and compares with your return.',
  },
  {
    id: 'tds',
    term: 'TDS (tax deducted at source)',
    match: ['TDS'],
    definition:
      'Tax that the payer withholds from a payment and deposits against your PAN. You claim it as a credit in your return.',
  },
  {
    id: 'tcs',
    term: 'TCS (tax collected at source)',
    match: ['TCS'],
    definition:
      'Tax that a seller or bank collects on certain sales and remittances. Like TDS, it is a prepayment you claim in your return.',
  },
  {
    id: 'pan',
    term: 'PAN (permanent account number)',
    match: ['PAN'],
    definition:
      'The 10-character taxpayer ID issued by the Income Tax Department. All reporting is matched on it.',
  },
  {
    id: 'itr',
    term: 'ITR (income tax return)',
    match: ['ITR'],
    definition:
      'The return you file each year to report income, claim deductions and credits, and settle tax.',
  },
  {
    id: 'tax-year',
    term: 'Tax year',
    match: ['tax year'],
    ignoreCase: true,
    definition:
      'The 1 April to 31 March year under the Income-tax Act 2025 (section 3). It replaces the old “previous year” and “assessment year” labels from tax year 2026-27.',
  },
  {
    id: 'assessment-year',
    term: 'Assessment year (AY)',
    match: ['assessment year'],
    ignoreCase: true,
    definition:
      'Under the 1961 Act, the year after the financial year in which that income was assessed. Still used for income up to FY 2025-26.',
  },
  {
    id: 'standard-deduction',
    term: 'Standard deduction',
    match: ['standard deduction'],
    ignoreCase: true,
    definition:
      'A flat deduction from salary or pension income: 75,000 in the new regime and 50,000 in the old regime.',
  },
  {
    id: 'rebate',
    term: 'Rebate (section 156)',
    match: ['rebate'],
    ignoreCase: true,
    definition:
      'A reduction of tax for resident individuals with modest income. In the new regime it makes taxable income up to 12 lakh tax-free. It does not cover special-rate income such as capital gains on shares or crypto.',
  },
  {
    id: 'cess',
    term: 'Cess',
    match: ['cess'],
    ignoreCase: true,
    definition: 'The 4% health and education cess, charged on income tax plus surcharge.',
  },
  {
    id: 'surcharge',
    term: 'Surcharge',
    match: ['surcharge'],
    ignoreCase: true,
    definition: 'An extra tax on the tax itself, charged only when income crosses high thresholds.',
  },
  {
    id: 'ltcg',
    term: 'LTCG (long-term capital gain)',
    match: ['LTCG'],
    definition:
      'A gain on an asset held longer than its holding period, for example more than 12 months for listed shares.',
  },
  {
    id: 'stcg',
    term: 'STCG (short-term capital gain)',
    match: ['STCG'],
    definition:
      'A gain on an asset sold within its holding period. Listed shares held 12 months or less are short-term.',
  },
  {
    id: 'stt',
    term: 'STT (securities transaction tax)',
    match: ['STT'],
    definition:
      'A small tax charged on trades on Indian stock exchanges. The concessional rates on equity gains apply only when STT was paid.',
  },
  {
    id: 'vda',
    term: 'VDA (virtual digital asset)',
    match: ['VDA'],
    definition:
      'The legal term for crypto tokens, stablecoins and NFTs. Gains are taxed at a flat 30% plus cess with no loss set-off.',
  },
  {
    id: 'nri',
    term: 'NRI (non-resident Indian)',
    match: ['NRI'],
    definition:
      'An Indian citizen or person of Indian origin who is non-resident for tax. Residence is a day count, not a passport or visa status.',
  },
  {
    id: 'rnor',
    term: 'RNOR (resident but not ordinarily resident)',
    match: ['RNOR'],
    definition:
      'A resident status, usually for two or three years after returning to India, in which foreign income earned and received abroad stays outside Indian tax.',
  },
  {
    id: 'ror',
    term: 'ROR (resident and ordinarily resident)',
    match: ['ROR'],
    definition: 'Full residence: worldwide income is taxable in India.',
  },
  {
    id: 'dtaa',
    term: 'DTAA (double taxation avoidance agreement)',
    match: ['DTAA'],
    definition:
      'A tax treaty between India and another country that decides which country taxes an income, and at what rate.',
  },
  {
    id: 'trc',
    term: 'TRC (tax residency certificate)',
    match: ['TRC'],
    definition:
      'A certificate from a country’s tax authority that you are its tax resident. It is needed to claim treaty rates.',
  },
  {
    id: 'lrs',
    term: 'LRS (Liberalised Remittance Scheme)',
    match: ['LRS'],
    definition: 'The RBI scheme under which resident individuals can send money abroad up to a yearly limit.',
  },
  {
    id: 'huf',
    term: 'HUF (Hindu undivided family)',
    match: ['HUF'],
    definition: 'A family unit that the Income-tax Act treats as a separate taxpayer with its own PAN.',
  },
  {
    id: 'schedule-fa',
    term: 'Schedule FA',
    match: ['Schedule FA'],
    definition:
      'The part of the return where a resident and ordinarily resident person lists foreign accounts, shares and other foreign assets.',
  },
  {
    id: 'form-130',
    term: 'Form 130',
    match: ['Form 130'],
    definition: 'The salary TDS certificate under the 2025 Act (section 395(4)). It replaces Form 16.',
  },
  {
    id: 'gstin',
    term: 'GSTIN',
    match: ['GSTIN'],
    definition: 'The 15-character GST registration number of a business. It appears on every GST invoice.',
  },
];
