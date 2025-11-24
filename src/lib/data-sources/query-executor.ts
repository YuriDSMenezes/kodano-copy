/**
 * Módulo para execução de queries
 */

import { getDataSourceAdapter } from "@/config/data-source"
import type { DataQuery, QueryResult } from "@/types/data-source"

/**
 * Executa uma query e retorna os resultados transformados
 */
export async function executeQuery(query: DataQuery): Promise<QueryResult> {
  const adapter = getDataSourceAdapter()
  return adapter.executeQuery(query)
}

