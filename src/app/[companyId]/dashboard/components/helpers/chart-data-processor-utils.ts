import type { ChartQuery } from "@/types/dashboard"
import type { ChartDataItem } from "./types"

export function processSingleQueryData(
  query: ChartQuery,
  sourceData: unknown[]
): ChartDataItem[] {
  return sourceData.map((item: unknown): ChartDataItem => ({
    name: (item as Record<string, unknown>).name as string || (item as Record<string, unknown>).date as string || (item as Record<string, unknown>).category as string || String((item as Record<string, unknown>).id),
    [query.name]: (item as Record<string, unknown>).value as number || (item as Record<string, unknown>).amount as number || 0,
  }))
}

