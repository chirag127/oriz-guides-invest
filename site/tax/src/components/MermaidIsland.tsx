import { useEffect, useId, useState } from 'react';

/** A mermaid diagram. The source text is in the static HTML; mermaid is imported once the island is visible. */
export default function MermaidIsland({ chart }: { readonly chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict' });
        const result = await mermaid.render(`mermaid-${id}`, chart);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  return (
    <figure className="my-6">
      <div className="oriz-mermaid overflow-x-auto rounded-lg border bg-card p-4">
        {svg ? (
          // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG produced by mermaid with securityLevel strict
          <div role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <pre className="whitespace-pre-wrap text-sm text-muted-foreground">{chart}</pre>
        )}
      </div>
      {failed && (
        <figcaption className="mt-2 text-sm text-muted-foreground">
          The diagram could not be drawn; its source is shown.
        </figcaption>
      )}
    </figure>
  );
}
