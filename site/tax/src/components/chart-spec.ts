export interface ChartPoint {
  readonly x: number | string;
  readonly y: number;
}

export interface ChartSpec {
  readonly type: 'line' | 'bar' | 'area';
  readonly title: string;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly data: readonly ChartPoint[];
}
