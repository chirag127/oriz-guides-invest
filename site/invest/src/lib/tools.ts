export interface ToolMeta {
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly appLabel: string;
}

const TOOL_CATALOG: Readonly<Record<string, ToolMeta>> = {
  'money:sip': {
    title: 'SIP & Step-Up Calculator',
    description:
      'Model monthly SIPs, yearly step-ups, and direct vs regular expense-ratio drag locally in your browser.',
    href: 'https://oriz.in/money/sip/',
    appLabel: 'Oriz Money',
  },
  'money:xirr': {
    title: 'XIRR Return Calculator',
    description:
      'Compute exact annualised returns (XIRR) for irregular SIP dates, top-ups and partial redemptions.',
    href: 'https://oriz.in/money/xirr/',
    appLabel: 'Oriz Money',
  },
  'money:lumpsum': {
    title: 'Lumpsum & CAGR Calculator',
    description: 'Project single-investment growth and compare post-cost compounding over 5 to 30 years.',
    href: 'https://oriz.in/money/lumpsum/',
    appLabel: 'Oriz Money',
  },
  'money:swp': {
    title: 'SWP Withdrawal Planner',
    description: 'Estimate sustainable monthly withdrawals and portfolio longevity for retirement.',
    href: 'https://oriz.in/money/swp/',
    appLabel: 'Oriz Money',
  },
  'money:ppf': {
    title: 'PPF Calculator',
    description: 'Calculate Public Provident Fund maturity and 5-year extension scenarios.',
    href: 'https://oriz.in/money/ppf/',
    appLabel: 'Oriz Money',
  },
  'markets:rebalance': {
    title: 'Asset Allocation & Rebalance Tool',
    description:
      'Check portfolio drift against target equity, debt and gold bands and compute exact buy/sell amounts.',
    href: 'https://oriz.in/markets/rebalance/',
    appLabel: 'Oriz Markets',
  },
  'documents:pdf-text': {
    title: 'Extract Text from PDF (CAS Reader)',
    description:
      'Read password-protected CAS or financial PDFs locally in your browser — files never leave your device.',
    href: 'https://oriz.in/tools/files/pdf-to-text/',
    appLabel: 'Oriz Documents',
  },
};

export function resolveToolMeta(app: string, tool: string): ToolMeta {
  const key = `${app}:${tool}`;
  const found = TOOL_CATALOG[key];
  if (found) return found;
  const niceTool = tool
    .split('-')
    .map((part) => (part ? `${part[0]?.toUpperCase() ?? ''}${part.slice(1)}` : ''))
    .join(' ');
  const niceApp = app ? `Oriz ${app[0]?.toUpperCase() ?? ''}${app.slice(1)}` : 'Oriz Tools';
  return {
    title: niceTool || 'Interactive Tool',
    description: `Open the free browser-only ${niceTool.toLowerCase()} tool on oriz.in.`,
    href: `https://oriz.in/${app}/${tool}/`,
    appLabel: niceApp,
  };
}

export const TOOL_LIST = Object.values(TOOL_CATALOG).map((t) => ({ label: t.title, href: t.href }));
