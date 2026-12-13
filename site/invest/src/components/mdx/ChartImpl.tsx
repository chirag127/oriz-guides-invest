import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CHART_COLORS, type ChartProps } from './chart-types';

const AXIS_TICK = { fill: 'currentColor', fontSize: 12 };

export default function ChartImpl({
  type = 'line',
  data = [],
  series = [],
  xKey,
  xLabel,
  yLabel,
}: ChartProps) {
  const rows = data as Record<string, string | number>[];
  const common = (
    <>
      <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.15} />
      <XAxis
        dataKey={xKey}
        tick={AXIS_TICK}
        stroke="currentColor"
        label={
          xLabel ? { value: xLabel, position: 'insideBottom', offset: -4, fill: 'currentColor' } : undefined
        }
      />
      <YAxis
        tick={AXIS_TICK}
        stroke="currentColor"
        width={56}
        label={
          yLabel
            ? { value: yLabel, angle: -90, position: 'insideLeft', fill: 'currentColor', dy: 60 }
            : undefined
        }
      />
      <Tooltip
        contentStyle={{
          background: 'var(--popover)',
          color: 'var(--popover-foreground)',
          border: '1px solid var(--border)',
          borderRadius: 8,
        }}
      />
      <Legend wrapperStyle={{ paddingTop: 16 }} />
    </>
  );

  return (
    <div className="h-72 w-full text-muted-foreground">
      <ResponsiveContainer width="100%" height="100%">
        {type === 'bar' ? (
          <BarChart data={rows} margin={{ top: 8, right: 12, bottom: 16, left: 4 }}>
            {common}
            {series.map((s, index) => (
              <Bar
                key={s.key}
                dataKey={s.key}
                name={s.label}
                fill={CHART_COLORS[index % CHART_COLORS.length]}
              />
            ))}
          </BarChart>
        ) : (
          <LineChart data={rows} margin={{ top: 8, right: 12, bottom: 16, left: 4 }}>
            {common}
            {series.map((s, index) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={CHART_COLORS[index % CHART_COLORS.length]}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
