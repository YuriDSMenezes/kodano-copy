export type DateRangePreset = "today" | "last7days" | "currentMonth" | "custom"

export interface DateRange {
  preset?: DateRangePreset
  startDate?: Date
  endDate?: Date
}

export interface NumberRange {
  min?: number
  max?: number
}

export interface SelectOption {
  value: string | number
  label: string
}

export type FilterType = "dateRange" | "select" | "multiSelect" | "numberRange" | "text"

export type TableFilterValue =
  | DateRange
  | string
  | string[]
  | number[]
  | NumberRange
  | null
  | undefined

export type TableFiltersState = Record<string, TableFilterValue>

export interface TableFilterConfig<T = any> {
  id: string
  label: string
  type: FilterType
  accessor: (item: T) => any
  options?: SelectOption[] // Para select e multiSelect
  presets?: DateRangePreset[] // Para dateRange
  placeholder?: string // Para text e numberRange
  className?: string // Classes CSS customizadas
}


