import type { TableFilterConfig } from "@/types/table-filters"
import type { Settlement } from "@/types/settlement"

export const settlementFiltersConfig: TableFilterConfig<Settlement>[] = [
  {
    id: "period",
    label: "Período de liquidação",
    type: "dateRange",
    accessor: (s) => s.expectedDate,
    presets: ["today", "last7days", "currentMonth", "custom"],
  },
  {
    id: "status",
    label: "Status",
    type: "multiSelect",
    accessor: (s) => s.status,
    options: [
      { value: "scheduled", label: "Agendada" },
      { value: "processing", label: "Processando" },
      { value: "settled", label: "Liquidada" },
      { value: "failed", label: "Falhada" },
      { value: "cancelled", label: "Cancelada" },
    ],
  },
  {
    id: "bank",
    label: "Banco",
    type: "select",
    accessor: (s) => s.bank,
    options: [
      { value: "Itaú", label: "Itaú" },
      { value: "Bradesco", label: "Bradesco" },
      { value: "Santander", label: "Santander" },
      { value: "Nubank", label: "Nubank" },
    ],
  },
  {
    id: "type",
    label: "Tipo",
    type: "multiSelect",
    accessor: (s) => s.type,
    options: [
      { value: "automatic", label: "Automática" },
      { value: "manual", label: "Manual" },
      { value: "anticipation", label: "Antecipação" },
    ],
  },
]


