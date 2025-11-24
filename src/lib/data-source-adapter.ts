/**
 * Interface e implementação do adapter para fontes de dados
 * Permite fácil troca de implementação (Cube Cloud, outra API, etc)
 */

import type {
  Cube,
  Measure,
  Dimension,
  DataQuery,
  QueryResult,
} from "@/types/data-source"

export interface DataSourceAdapter {
  /**
   * Busca todos os cubes disponíveis
   */
  getCubes(): Promise<Cube[]>

  /**
   * Busca um cube específico por nome
   */
  getCubeByName(name: string): Promise<Cube | null>

  /**
   * Busca todas as measures de um cube
   */
  getMeasures(cubeName: string): Promise<Measure[]>

  /**
   * Busca uma measure específica
   */
  getMeasureByName(cubeName: string, measureName: string): Promise<Measure | null>

  /**
   * Busca todas as dimensions de um cube
   */
  getDimensions(cubeName: string): Promise<Dimension[]>

  /**
   * Busca uma dimension específica
   */
  getDimensionByName(cubeName: string, dimensionName: string): Promise<Dimension | null>

  /**
   * Executa uma query e retorna os resultados
   */
  executeQuery(query: DataQuery): Promise<QueryResult>
}

/**
 * Implementação do adapter para Cube Cloud
 */
export class CubeCloudAdapter implements DataSourceAdapter {
  private cubeApiUrl: string
  private cubeApiToken?: string

  constructor(options?: { cubeApiUrl?: string; cubeApiToken?: string }) {
    this.cubeApiUrl = options?.cubeApiUrl || process.env.NEXT_PUBLIC_CUBE_API_URL || ""
    this.cubeApiToken = options?.cubeApiToken || process.env.NEXT_PUBLIC_CUBE_API_TOKEN

    if (!this.cubeApiUrl) {
      throw new Error("Cube Cloud API URL not configured. Define NEXT_PUBLIC_CUBE_API_URL")
    }
  }

  private getBaseUrl(): string {
    return this.cubeApiUrl.replace(/\/cubejs-api\/v1\/?$/, "").replace(/\/$/, "")
  }

  private async fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.getBaseUrl()}${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(this.cubeApiToken && { Authorization: this.cubeApiToken }),
      ...options?.headers,
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Cube Cloud API error: ${response.status} - ${errorText}`)
    }

    return response.json()
  }

  async getCubes(): Promise<Cube[]> {
    const meta = await this.fetchApi<{ cubes: any[] }>("/cubejs-api/v1/meta")

    return meta.cubes?.map((cube) => ({
      name: cube.name,
      title: cube.title || cube.name,
      type: cube.type || "view",
      measures: cube.measures?.map((m: any) => ({
        name: m.name,
        title: m.title || m.name,
        shortTitle: m.shortTitle || m.title || m.name,
        type: m.type || "number",
        cubeName: cube.name,
      })) || [],
      dimensions: cube.dimensions?.map((d: any) => ({
        name: d.name,
        title: d.title || d.name,
        shortTitle: d.shortTitle || d.title || d.name,
        type: d.type || "string",
        cubeName: cube.name,
      })) || [],
    })) || []
  }

  async getCubeByName(name: string): Promise<Cube | null> {
    const cubes = await this.getCubes()
    return cubes.find((cube) => cube.name === name) || null
  }

  async getMeasures(cubeName: string): Promise<Measure[]> {
    const cube = await this.getCubeByName(cubeName)
    return cube?.measures || []
  }

  async getMeasureByName(cubeName: string, measureName: string): Promise<Measure | null> {
    const measures = await this.getMeasures(cubeName)
    return measures.find((m) => m.name === measureName) || null
  }

  async getDimensions(cubeName: string): Promise<Dimension[]> {
    const cube = await this.getCubeByName(cubeName)
    return cube?.dimensions || []
  }

  async getDimensionByName(cubeName: string, dimensionName: string): Promise<Dimension | null> {
    const dimensions = await this.getDimensions(cubeName)
    return dimensions.find((d) => d.name === dimensionName) || null
  }

  async executeQuery(query: DataQuery): Promise<QueryResult> {
    const response = await this.fetchApi<any>("/cubejs-api/v1/load", {
      method: "POST",
      body: JSON.stringify({ query }),
    })

    const { data, annotation } = response

    // Transformar dados
    const transformedData = this.transformResponseData(data, annotation)

    // Extrair categorias dos metadados
    const categories = Object.keys(annotation.measures || {}).map((key) => {
      const meta = annotation.measures[key]
      return meta?.shortTitle || meta?.title || key
    })

    return {
      data: transformedData,
      categories,
      metadata: {
        measures: annotation.measures || {},
        dimensions: annotation.dimensions || {},
        timeDimensions: annotation.timeDimensions || {},
      },
    }
  }

  private transformResponseData(
    data: Array<Record<string, unknown>>,
    annotation: any
  ): Array<Record<string, unknown>> {
    if (!data || data.length === 0) {
      return []
    }

    const timeDimensionKeys = Object.keys(annotation.timeDimensions || {})
    const dimensionKeys = Object.keys(annotation.dimensions || {})
    const measureKeys = Object.keys(annotation.measures || {})

    return data.map((row) => {
      const result: Record<string, unknown> = {}

      // Determinar chave de nome (priorizar timeDimensions)
      let nameKey: string | null = null
      let nameValue: unknown = null

      if (timeDimensionKeys.length > 0) {
        nameKey = timeDimensionKeys[0]
        nameValue = row[nameKey]
      } else if (dimensionKeys.length > 0) {
        nameKey = dimensionKeys[0]
        nameValue = row[nameKey]
      }

      if (nameKey && nameValue !== null && nameValue !== undefined) {
        if (typeof nameValue === "string" && nameValue.match(/^\d{4}-\d{2}-\d{2}/)) {
          const date = new Date(nameValue)
          result.name = date.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
          })
        } else {
          result.name = String(nameValue)
        }
      }

      // Adicionar valores das measures usando títulos dos metadados
      measureKeys.forEach((measureKey) => {
        const value = row[measureKey]
        const measureMeta = annotation.measures[measureKey]

        const categoryName = measureMeta?.shortTitle || measureMeta?.title || measureKey
        const numValue = typeof value === "number" ? value : parseFloat(String(value || 0))

        result[categoryName] = numValue
      })

      return result
    })
  }
}

/**
 * Factory function para criar adapter baseado em configuração
 */
export function createDataSourceAdapter(
  type: "cube-cloud" = "cube-cloud",
  options?: { cubeApiUrl?: string; cubeApiToken?: string }
): DataSourceAdapter {
  switch (type) {
    case "cube-cloud":
      return new CubeCloudAdapter(options)
    default:
      throw new Error(`Unknown data source adapter type: ${type}`)
  }
}

