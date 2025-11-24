import { getDataSourceAdapter } from "@/config/data-source"
import type { DataQuery, QueryResult } from "@/types/data-source"

export async function executeQuery(query: DataQuery): Promise<QueryResult> {
  const adapter = getDataSourceAdapter()
  return adapter.executeQuery(query)
}

