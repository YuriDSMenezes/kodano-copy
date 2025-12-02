import type {
  TableFilterConfig,
  TableFiltersState,
  DateRange,
  NumberRange,
} from "@/types/table-filters"

export function applyDateRangeFilter<T>(
  data: T[],
  accessor: (item: T) => Date,
  range: DateRange | null | undefined
): T[] {
  if (!range) return data

  const now = new Date()
  let startDate: Date | null = null
  let endDate: Date | null = null

  if (range.preset === "today") {
    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)
  } else if (range.preset === "last7days") {
    startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    endDate = now
  } else if (range.preset === "currentMonth") {
    startDate = new Date(now.getFullYear(), now.getMonth(), 1)
    endDate = now
  } else if (range.preset === "custom") {
    startDate = range.startDate || null
    endDate = range.endDate || null
  }

  if (!startDate || !endDate) return data

  return data.filter((item) => {
    const itemDate = accessor(item)
    return itemDate >= startDate! && itemDate <= endDate!
  })
}

export function applySelectFilter<T>(
  data: T[],
  accessor: (item: T) => any,
  value: string | number | null | undefined
): T[] {
  if (!value) return data

  return data.filter((item) => {
    const itemValue = accessor(item)
    return String(itemValue) === String(value)
  })
}

export function applyMultiSelectFilter<T>(
  data: T[],
  accessor: (item: T) => any,
  values: (string | number)[] | null | undefined
): T[] {
  if (!values || values.length === 0) return data

  return data.filter((item) => {
    const itemValue = accessor(item)
    return values.some((val) => String(itemValue) === String(val))
  })
}

export function applyNumberRangeFilter<T>(
  data: T[],
  accessor: (item: T) => number,
  range: NumberRange | null | undefined
): T[] {
  if (!range) return data

  return data.filter((item) => {
    const itemValue = accessor(item)
    const absValue = Math.abs(itemValue)

    if (range.min !== undefined && absValue < range.min) return false
    if (range.max !== undefined && absValue > range.max) return false

    return true
  })
}

export function applyTextFilter<T>(
  data: T[],
  accessor: (item: T) => string,
  search: string | null | undefined
): T[] {
  if (!search || search.trim() === "") return data

  const searchLower = search.toLowerCase().trim()

  return data.filter((item) => {
    const itemValue = accessor(item)
    return String(itemValue).toLowerCase().includes(searchLower)
  })
}

export function applyAllFilters<T>(
  data: T[],
  config: TableFilterConfig<T>[],
  values: TableFiltersState
): T[] {
  let filtered = [...data]

  for (const filterConfig of config) {
    const filterValue = values[filterConfig.id]

    if (filterValue === null || filterValue === undefined) continue

    switch (filterConfig.type) {
      case "dateRange":
        filtered = applyDateRangeFilter(
          filtered,
          filterConfig.accessor as (item: T) => Date,
          filterValue as DateRange
        )
        break

      case "select":
        filtered = applySelectFilter(
          filtered,
          filterConfig.accessor,
          filterValue as string | number
        )
        break

      case "multiSelect":
        filtered = applyMultiSelectFilter(
          filtered,
          filterConfig.accessor,
          filterValue as (string | number)[]
        )
        break

      case "numberRange":
        filtered = applyNumberRangeFilter(
          filtered,
          filterConfig.accessor as (item: T) => number,
          filterValue as NumberRange
        )
        break

      case "text":
        filtered = applyTextFilter(
          filtered,
          filterConfig.accessor as (item: T) => string,
          filterValue as string
        )
        break
    }
  }

  return filtered
}


