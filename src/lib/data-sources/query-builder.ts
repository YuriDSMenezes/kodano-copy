import type { DataQuery, QueryConfig, ChartPreset } from "@/types/data-source"

export function buildQuery(config: QueryConfig): DataQuery {
  const query: DataQuery = {
    measures: config.measures,
  }

  if (config.timeDimensions && config.timeDimensions.length > 0) {
    query.timeDimensions = config.timeDimensions.map((td) => ({
      dimension: td.dimension,
      granularity: td.granularity || "day",
      dateRange: td.dateRange,
    }))
  } else if (config.dimensions && config.dimensions.length > 0) {
    query.dimensions = config.dimensions
  }

  if (config.filters && Object.keys(config.filters).length > 0) {
    query.filters = Object.entries(config.filters).map(([key, value]) => ({
      dimension: key,
      operator: "equals",
      values: Array.isArray(value) ? value.map(String) : [String(value)],
    }))
  }

  if (config.groupBy && config.groupBy.length > 0) {
  }

  return query
}

export function buildQueryFromPreset(preset: ChartPreset): DataQuery {
  return buildQuery(preset.queryConfig)
}

export function buildQueryConfig(params: {
  measures: string[]
  dimensions?: string[]
  timeDimensions?: Array<{ dimension: string; granularity?: string }>
  filters?: Record<string, unknown>
  aggregation?: string
}): QueryConfig {
  return {
    measures: params.measures,
    dimensions: params.dimensions,
    timeDimensions: params.timeDimensions,
    filters: params.filters,
    aggregation: params.aggregation,
  }
}

