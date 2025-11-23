import type { ChartQuery } from "@/types/dashboard"
import type { ChartDataItem } from "./types"

export function processSingleQueryData(
  query: ChartQuery,
  sourceData: any[]
): ChartDataItem[] {
  return sourceData.map((item) => ({
    name: item.name || item.date || item.category || String(item.id),
    [query.name]: item.value || item.amount || 0,
  }))
}

