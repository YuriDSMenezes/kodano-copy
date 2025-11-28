"use client"

import { useState, useCallback, useMemo } from "react"
import type { TableFilterConfig, TableFiltersState } from "@/types/table-filters"
import { applyAllFilters } from "@/lib/table-filter-utils"

export function useTableFilters<T>(config: TableFilterConfig<T>[]) {
  const [filterValues, setFilterValues] = useState<TableFiltersState>({})

  const setFilterValue = useCallback((filterId: string, value: any) => {
    setFilterValues((prev) => ({
      ...prev,
      [filterId]: value,
    }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilterValues({})
  }, [])

  const applyFilters = useCallback(
    (data: T[]): T[] => {
      return applyAllFilters(data, config, filterValues)
    },
    [config, filterValues]
  )

  const hasActiveFilters = useMemo(() => {
    return Object.values(filterValues).some(
      (value) => value !== null && value !== undefined
    )
  }, [filterValues])

  const getFilterValue = useCallback(
    (filterId: string) => {
      return filterValues[filterId]
    },
    [filterValues]
  )

  return {
    filterValues,
    setFilterValue,
    clearFilters,
    applyFilters,
    hasActiveFilters,
    getFilterValue,
  }
}

