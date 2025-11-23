export type CustomChartType = "bar" | "line" | "area" | "donut" | "kpi"

export type KPIStatus = "within" | "observe" | "critical"

export type DataSource =
  | "payout"
  | "chargeback"
  | "transactions"
  | "refunds"
  | "approval_rate"
  | "sales_by_payment_type"

export type AggregationType = "sum" | "avg" | "count" | "min" | "max"

export interface ChartQuery {
  name: string
  dataSource: DataSource
  filters?: Record<string, any>
  aggregation?: AggregationType
  groupBy?: string[]
}

export interface ChartStyle {
  colors: string[]
  palette?: string
}

export interface WidgetLayout {
  x: number
  y: number
  w: number
  h: number
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
}

export interface CustomChartConfig {
  id: string
  title: string
  type: CustomChartType
  queries: ChartQuery[]
  style?: ChartStyle // Opcional para KPIs
  layout: WidgetLayout
  createdAt?: string
  updatedAt?: string
  // Campos específicos para KPIs
  status?: KPIStatus
  range?: string
}

export interface DashboardWidget {
  id: string
  type: "default" | "custom"
  config: CustomChartConfig | null
  widgetComponent?: string // Para widgets padrão como "TotalTransactions", "Chargeback", etc.
  layout?: WidgetLayout // Layout para widgets padrão também
}

export interface DashboardLayout {
  widgets: DashboardWidget[]
  layout: Record<string, WidgetLayout> // widgetId -> layout
}

