"use client"

import * as React from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { DataSource, ChartQuery, AggregationType } from "@/types/dashboard"
import { cn } from "@/lib/utils"

const DATA_SOURCE_LABELS: Record<DataSource, string> = {
  payout: "Payout",
  chargeback: "Chargeback",
  transactions: "Transações",
  refunds: "Reembolsos",
  approval_rate: "Taxa de Aprovação",
  sales_by_payment_type: "Vendas por Tipo de Pagamento",
}

const AGGREGATION_LABELS: Record<AggregationType, string> = {
  sum: "Soma",
  avg: "Média",
  count: "Contagem",
  min: "Mínimo",
  max: "Máximo",
}

type DataSourceSelectorProps = {
  selectedSources: DataSource[]
  onSourcesChange: (sources: DataSource[]) => void
  queries: ChartQuery[]
  onQueriesChange: (queries: ChartQuery[]) => void
  className?: string
}

export function DataSourceSelector({
  selectedSources,
  onSourcesChange,
  queries,
  onQueriesChange,
  className,
}: DataSourceSelectorProps) {
  const handleSourceToggle = (source: DataSource) => {
    if (selectedSources.includes(source)) {
      onSourcesChange(selectedSources.filter((s) => s !== source))
      onQueriesChange(queries.filter((q) => q.dataSource !== source))
    } else {
      onSourcesChange([...selectedSources, source])
      onQueriesChange([
        ...queries,
        {
          name: `query_${source}`,
          dataSource: source,
          aggregation: "sum",
        },
      ])
    }
  }

  const updateQuery = (index: number, updates: Partial<ChartQuery>) => {
    const newQueries = [...queries]
    newQueries[index] = { ...newQueries[index], ...updates }
    onQueriesChange(newQueries)
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <Label className="text-sm font-semibold mb-2 block">
          Fontes de Dados
        </Label>
        <div className="space-y-2">
          {(Object.keys(DATA_SOURCE_LABELS) as DataSource[]).map((source) => (
            <div key={source} className="flex items-center space-x-2">
              <Checkbox
                id={source}
                checked={selectedSources.includes(source)}
                onCheckedChange={() => handleSourceToggle(source)}
              />
              <Label
                htmlFor={source}
                className="text-sm font-normal cursor-pointer"
              >
                {DATA_SOURCE_LABELS[source]}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {queries.length > 0 && (
        <div>
          <Label className="text-sm font-semibold mb-2 block">
            Configuração de Queries
          </Label>
          <div className="space-y-3">
            {queries.map((query, index) => (
              <div
                key={index}
                className="p-3 rounded-lg border border-[var(--dashboard-border)] bg-[var(--dashboard-bg-light)]"
              >
                <div className="space-y-2">
                  <div>
                    <Label className="text-xs text-[var(--dashboard-text-secondary)]">
                      Query: {query.name}
                    </Label>
                    <div className="text-sm font-medium text-[var(--dashboard-text-primary)]">
                      {DATA_SOURCE_LABELS[query.dataSource]}
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-[var(--dashboard-text-secondary)] mb-1 block">
                      Agregação
                    </Label>
                    <select
                      value={query.aggregation || "sum"}
                      onChange={(e) =>
                        updateQuery(index, {
                          aggregation: e.target.value as AggregationType,
                        })
                      }
                      className="w-full px-2 py-1 text-sm rounded border border-[var(--dashboard-border)] bg-background"
                    >
                      {(Object.keys(AGGREGATION_LABELS) as AggregationType[]).map(
                        (agg) => (
                          <option key={agg} value={agg}>
                            {AGGREGATION_LABELS[agg]}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

