import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ChartSpec } from './chart-spec';

const STROKE = 'var(--foreground)';

/** The recharts part of <Chart>. Loaded with next/dynamic, so recharts never ships in first-load JS. */
export default function ChartInner({ spec }: { readonly spec: ChartSpec }) {
  const data = spec.data.map((point) => ({ x: point.x, y: point.y }));
  const axes = (
    <>
      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
      <XAxis dataKey="x" stroke="var(--muted-foreground)" tick={{ fontSize: 12 }} />
      <YAxis stroke="var(--muted-foreground)" tick={{ fontSize: 12 }} width={44} />
      <Tooltip
        contentStyle={{
          background: 'var(--popover)',
          border: '1px solid var(--border)',
          color: 'var(--popover-foreground)',
        }}
        formatter={(value) => [String(value), spec.yLabel ?? 'Value']}
        labelFormatter={(label) => `${spec.xLabel ?? ''} ${String(label)}`.trim()}
      />
    </>
  );
  return (
    <ResponsiveContainer width="100%" height={300}>
      {spec.type === 'bar' ? (
        <BarChart data={data}>
          {axes}
          <Bar dataKey="y" fill={STROKE} isAnimationActive={false} />
        </BarChart>
      ) : spec.type === 'area' ? (
        <AreaChart data={data}>
          {axes}
          <Area dataKey="y" stroke={STROKE} fill="var(--muted)" isAnimationActive={false} />
        </AreaChart>
      ) : (
        <LineChart data={data}>
          {axes}
          <Line dataKey="y" stroke={STROKE} strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
        </LineChart>
      )}
    </ResponsiveContainer>
  );
}
