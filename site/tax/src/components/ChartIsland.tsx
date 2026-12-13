import { lazy, Suspense, useEffect, useState } from 'react';
import type { ChartSpec } from './chart-spec';

const ChartInner = lazy(() => import('./ChartInner'));

/** A chart from inline data. The data table is in the static HTML; recharts loads once the island is visible. */
export default function ChartIsland({ spec }: { readonly spec: ChartSpec }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const placeholder = (
    <div className="h-[300px] animate-pulse rounded-md bg-muted motion-reduce:animate-none" />
  );
  return (
    <figure className="my-6 rounded-lg border bg-card p-4">
      <figcaption className="mb-3 font-semibold">{spec.title}</figcaption>
      <div aria-hidden="true">
        {ready ? <Suspense fallback={placeholder}>{<ChartInner spec={spec} />}</Suspense> : placeholder}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Show the data as a table</summary>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="border-b py-1 pe-4">{spec.xLabel ?? 'x'}</th>
              <th className="border-b py-1">{spec.yLabel ?? 'y'}</th>
            </tr>
          </thead>
          <tbody>
            {spec.data.map((point) => (
              <tr key={String(point.x)}>
                <td className="border-b py-1 pe-4">{point.x}</td>
                <td className="border-b py-1">{point.y}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
