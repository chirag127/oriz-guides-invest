export interface ChartSeries {
  readonly key: string;
  readonly label: string;
}

export interface ChartProps {
  readonly type?: 'line' | 'bar';
  readonly title?: string;
  readonly xKey: string;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly data?: readonly Record<string, string | number>[];
  readonly series?: readonly ChartSeries[];
  readonly note?: string;
}

/** Colors readable on both the light and the dark background. */
export const CHART_COLORS = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#ea580c'] as const;
