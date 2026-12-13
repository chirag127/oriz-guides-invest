import Callout from './Callout.astro';
import Chart from './Chart.astro';
import GlossaryTerm from './GlossaryTerm.astro';
import MdxLink from './MdxLink.astro';
import Mermaid from './Mermaid.astro';
import Table from './Table.astro';
import ToolLink from './ToolLink.astro';

/** Components MDX posts use without importing them. */
export const MDX_COMPONENTS = { Callout, Chart, GlossaryTerm, Mermaid, ToolLink, a: MdxLink, table: Table };
