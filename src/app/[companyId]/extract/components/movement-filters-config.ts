import type { TableFilterConfig } from "@/types/table-filters"
import type { Movement } from "@/types/extract"
import { getMovementTypeLabel, getOriginLabel } from "@/lib/extract-utils"

export const movementFiltersConfig: TableFilterConfig<Movement>[] = [
  {
    id: "period",
    label: "Período",
    type: "dateRange",
    accessor: (m) => m.dateTime,
    presets: ["today", "last7days", "currentMonth", "custom"],
  },
  {
    id: "type",
    label: "Tipo de movimento",
    type: "multiSelect",
    accessor: (m) => m.type,
    options: [
      { value: "credit", label: "Crédito" },
      { value: "debit", label: "Débito" },
      { value: "adjustment", label: "Ajuste" },
      { value: "payout", label: "Payout" },
      { value: "anticipation", label: "Antecipação" },
      { value: "chargeback", label: "Chargeback" },
    ],
  },
  {
    id: "origin",
    label: "Origem",
    type: "multiSelect",
    accessor: (m) => m.origin,
    options: [
      { value: "sale", label: "Venda" },
      { value: "fee", label: "Taxa" },
      { value: "refund", label: "Estorno" },
      { value: "chargeback", label: "Chargeback" },
      { value: "manual_adjustment", label: "Ajuste manual" },
    ],
  },
  {
    id: "amount",
    label: "Valor",
    type: "numberRange",
    accessor: (m) => Math.abs(m.amount),
    placeholder: "Valor mínimo e máximo",
  },
  {
    id: "reference",
    label: "Referência",
    type: "text",
    accessor: (m) => {
      if (m.reference) {
        return `${m.reference.type}#${m.reference.id}`
      }
      return m.description
    },
    placeholder: "ID transação, liquidação ou disputa",
  },
]

