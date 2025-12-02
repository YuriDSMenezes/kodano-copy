import { CubeCloudDimensionMeta, CubeCloudMeasureMeta } from "@/lib/cube-cloud"

export type CustomChartType = 
  | "area-gradient"
  | "bar-interactive" 
  | "line-multiple"
  | "line-interactive"
  | "pie-label"
  | "radar-multiple"
  | "radial-stacked"
  | "bar-advanced"
  | "kpi"

export type KPIStatus = "within" | "observe" | "critical"

export type DataSource =
  | "payout"
  | "chargeback"
  | "transactions"
  | "refunds"
  | "approval_rate"
  | "sales_by_payment_type"
  | string

export type AggregationType = "sum" | "avg" | "count" | "min" | "max"

export interface ChartQuery {
  name: string
  dataSource: DataSource
  filters?: Record<string, unknown>
  aggregation?: AggregationType
  groupBy?: string[]
  cubeName?: string
  measureName?: string
  dimensionName?: string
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
  style?: ChartStyle
  layout: WidgetLayout
  createdAt?: string
  updatedAt?: string
  status?: KPIStatus
  range?: string
}

export interface DashboardWidget {
  id: string
  type: "default" | "custom"
  config: CustomChartConfig | null
  widgetComponent?: string
  layout?: WidgetLayout
}

export interface DashboardLayout {
  widgets: DashboardWidget[]
  layout: Record<string, WidgetLayout>
}

export type CubeCloudCube = {
  name: string
  title: string
  type: string
  measures: Array<{
    name: string
    title: string
    shortTitle: string
    type: string
  }>
  dimensions: Array<{
    name: string
    title: string
    shortTitle: string
    type: string
  }>
}

export type CubeCloudMetaResponse = {
  cubes: CubeCloudCube[]
}

export async function fetchCubeCloudMeta(
  options?: {
    cubeApiUrl?: string
    cubeApiToken?: string
  }
): Promise<CubeCloudMetaResponse> {
  const cubeApiUrl = options?.cubeApiUrl || process.env.NEXT_PUBLIC_CUBE_API_URL
  const cubeApiToken = options?.cubeApiToken || process.env.NEXT_PUBLIC_CUBE_API_TOKEN

  if (!cubeApiUrl) {
    throw new Error("Cube Cloud API URL not configured. Define NEXT_PUBLIC_CUBE_API_URL")
  }

  const baseUrl = cubeApiUrl.replace(/\/cubejs-api\/v1\/?$/, "").replace(/\/$/, "")
  const url = `${baseUrl}/cubejs-api/v1/meta`

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(cubeApiToken && { Authorization: cubeApiToken }),
    },
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Cube Cloud API error: ${response.status} - ${errorText}`)
  }

  const meta = await response.json()
  
  const cubes: CubeCloudCube[] = meta.cubes?.map((cube: CubeCloudCube) => ({
    name: cube.name,
    title: cube.title || cube.name,
    type: cube.type || "view",
    measures: cube.measures?.map((m: CubeCloudMeasureMeta) => ({
      name: m.name,
      title: m.title || m.name,
      shortTitle: m.shortTitle || m.title || m.name,
      type: m.type || "number",
    })) || [],
    dimensions: cube.dimensions?.map((d: CubeCloudDimensionMeta) => ({
      name: d.name,
      title: d.title || d.name,
      shortTitle: d.shortTitle || d.title || d.name,
      type: d.type || "string",
    })) || [],
  })) || []

  return { cubes }
}

