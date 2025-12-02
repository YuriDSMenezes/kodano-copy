
export interface AreaGradientDataPoint {
  month: string
  desktop: number
  mobile: number
}

export interface LineMultipleDataPoint {
  month: string
  desktop: number
  mobile: number
}

export interface LineInteractiveDataPoint {
  date: string
  desktop: number
  mobile: number
}

export interface PieLabelDataPoint {
  browser: string
  visitors: number
  fill: string
}

export interface RadarMultipleDataPoint {
  month: string
  desktop: number
  mobile: number
}

export interface RadialStackedDataPoint {
  month: string
  desktop: number
  mobile: number
}

export interface BarAdvancedDataPoint {
  date: string
  running: number
  swimming: number
}

export type FormattedChartData = 
  | AreaGradientDataPoint[]
  | LineMultipleDataPoint[]
  | LineInteractiveDataPoint[]
  | PieLabelDataPoint[]
  | RadarMultipleDataPoint[]
  | RadialStackedDataPoint[]
  | BarAdvancedDataPoint[]

export interface ChartFormatterResult<T = FormattedChartData> {
  data: T
  categories: string[]
  config: Record<string, { label: string; color: string }>
}

