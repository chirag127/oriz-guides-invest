import { Card, CardContent } from '@chirag127/oriz-shell';
import { useEffect, useId, useRef, useState } from 'react';

interface MermaidProps {
  readonly chart: string;
}

function isDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

/**
 * Mermaid diagram. The static HTML holds the diagram source in a <pre>, so it reads without JS.
 * mermaid.js (large) is imported only when the figure scrolls near the viewport.
 */
export default function MermaidView({ chart }: MermaidProps) {
  const ref = useRef<HTMLElement>(null);
  const rawId = useId();
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'neutral'>('neutral');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setTheme(isDark() ? 'dark' : 'neutral');
    const mo = new MutationObserver(() => setTheme(isDark() ? 'dark' : 'neutral'));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme, fontFamily: 'inherit' });
        const id = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, '')}-${theme}`;
        const result = await mermaid.render(id, chart);
        if (!cancelled) setSvg(result.svg);
      } catch (error) {
        console.error('Mermaid render failed', error);
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [visible, theme, chart, rawId]);

  return (
    <figure ref={ref} className="mermaid-figure not-prose my-6 overflow-x-auto">
      <Card size="sm">
        <CardContent>
          {svg && !failed ? (
            // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG from mermaid with securityLevel strict, source is our own MDX
            <div role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
          ) : (
            <pre className="m-0 overflow-x-auto text-xs leading-relaxed text-muted-foreground">
              <code>{chart}</code>
            </pre>
          )}
        </CardContent>
      </Card>
    </figure>
  );
}
