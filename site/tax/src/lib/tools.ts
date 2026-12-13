// Known Oriz tool targets referenced by <ToolLink app="..." tool="..." /> in posts.

export interface ToolInfo {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

const KNOWN_TOOLS: Record<string, ToolInfo> = {
  'money/regime-compare': {
    title: 'Old vs New Tax Regime Calculator',
    description:
      'Compare tax year 2026-27 tax under section 202 and the old regime with your own deductions.',
    href: 'https://oriz.in/money/regime-compare/',
  },
  'money/income-tax': {
    title: 'India Income Tax Calculator (TY 2026-27)',
    description: 'Compute slab tax, section 156 rebate, marginal relief, surcharge and 4% cess.',
    href: 'https://oriz.in/money/income-tax/',
  },
  'money/hra': {
    title: 'HRA Exemption Calculator',
    description:
      'Calculate House Rent Allowance exemption for the old tax regime across metro and non-metro cities.',
    href: 'https://oriz.in/money/hra/',
  },
  'money/capital-gains': {
    title: 'Capital Gains Tax Calculator',
    description: 'Estimate STCG, LTCG, the 1.25 lakh equity exemption and 31 January 2018 grandfathering.',
    href: 'https://oriz.in/money/capital-gains/',
  },
  'money/crypto-tax': {
    title: 'Crypto (VDA) Tax & 1% TDS Calculator',
    description: 'Compute flat 30% VDA tax under section 194 plus cess and 1% TDS under section 393.',
    href: 'https://oriz.in/money/crypto-tax/',
  },
  'money/tds': {
    title: 'TDS Rate & Threshold Lookup',
    description: 'Check consolidated section 392 and 393 TDS rates and thresholds.',
    href: 'https://oriz.in/money/tds/',
  },
  'money/advance-tax': {
    title: 'Advance Tax Schedule Calculator',
    description: 'Split your estimated tax liability across the four quarterly advance-tax dates.',
    href: 'https://oriz.in/money/advance-tax/',
  },
};

function labelFromSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function resolveToolLink(app: string, tool: string): ToolInfo {
  const key = `${app}/${tool}`;
  const known = KNOWN_TOOLS[key];
  if (known) return known;
  const label = labelFromSlug(tool);
  return {
    title: `${label} tool`,
    description: `Open the free browser-only ${label.toLowerCase()} calculator on Oriz.`,
    href: `https://oriz.in/${app}/${tool}/`,
  };
}
