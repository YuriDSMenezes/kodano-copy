import { createDataSourceAdapter, type DataSourceAdapter } from "@/lib/data-source-adapter"

let adapterInstance: DataSourceAdapter | null = null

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

export function resetDataSourceAdapter(): void {
  adapterInstance = null
}

