/**
 * Configuração e factory para fontes de dados
 */

import { createDataSourceAdapter, type DataSourceAdapter } from "@/lib/data-source-adapter"

let adapterInstance: DataSourceAdapter | null = null

/**
 * Obtém instância singleton do adapter
 */
export function getDataSourceAdapter(): DataSourceAdapter {
  if (!adapterInstance) {
    const adapterType = (process.env.NEXT_PUBLIC_DATA_SOURCE_ADAPTER as "cube-cloud") || "cube-cloud"
    adapterInstance = createDataSourceAdapter(adapterType, {
      cubeApiUrl: process.env.NEXT_PUBLIC_CUBE_API_URL,
      cubeApiToken: process.env.NEXT_PUBLIC_CUBE_API_TOKEN,
    })
  }
  return adapterInstance
}

/**
 * Reseta a instância do adapter (útil para testes)
 */
export function resetDataSourceAdapter(): void {
  adapterInstance = null
}

