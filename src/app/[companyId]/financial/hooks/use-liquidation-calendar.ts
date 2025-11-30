"use client"

import * as React from "react"
import { getMockSettlements } from "@/lib/settlement-mock"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import { isBankHoliday, getBankHolidayName, isBankBusinessDay } from "@/lib/bank-holidays"
import type { Settlement } from "@/types/settlement"

export interface DayLiquidationData {
  date: Date
  grossValue: number
  netValue: number
  transactionCount: number
  settlements: Settlement[]
  isHoliday: boolean
  hasLiquidation: boolean
  holidayName: string | null
}

/**
 * Hook para gerenciar dados do calendário de liquidação
 */
export function useLiquidationCalendar() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date())
  const [viewMode, setViewMode] = React.useState<"month" | "week">("month")

  const orgId = React.useMemo(
    () => getCurrentOrganizationId() || "org-test",
    [getCurrentOrganizationId]
  )

  // Buscar todos os settlements
  const settlements = React.useMemo(
    () => getMockSettlements(orgId),
    [orgId]
  )

  // Agrupar settlements por data
  const liquidationDataByDate = React.useMemo(() => {
    const dataMap = new Map<string, DayLiquidationData>()

    settlements.forEach((settlement) => {
      const dateKey = settlement.expectedDate.toISOString().split("T")[0]
      
      if (!dataMap.has(dateKey)) {
        const date = new Date(settlement.expectedDate)
        const isHoliday = isBankHoliday(date)
        const holidayName = getBankHolidayName(date)

        dataMap.set(dateKey, {
          date,
          grossValue: 0,
          netValue: 0,
          transactionCount: 0,
          settlements: [],
          isHoliday,
          hasLiquidation: false,
          holidayName,
        })
      }

      const dayData = dataMap.get(dateKey)!
      dayData.grossValue += settlement.grossValue
      dayData.netValue += settlement.netValue
      dayData.transactionCount += settlement.transactionCount
      dayData.settlements.push(settlement)
      dayData.hasLiquidation = true
    })

    return dataMap
  }, [settlements])

  /**
   * Obtém dados de liquidação para uma data específica
   */
  const getDayData = React.useCallback(
    (date: Date): DayLiquidationData => {
      const dateKey = date.toISOString().split("T")[0]
      const existingData = liquidationDataByDate.get(dateKey)

      if (existingData) {
        return existingData
      }

      // Retorna dados vazios para dias sem liquidação
      const isHoliday = isBankHoliday(date)
      const holidayName = getBankHolidayName(date)

      return {
        date,
        grossValue: 0,
        netValue: 0,
        transactionCount: 0,
        settlements: [],
        isHoliday,
        hasLiquidation: false,
        holidayName,
      }
    },
    [liquidationDataByDate]
  )

  /**
   * Verifica se uma data tem liquidação
   */
  const hasLiquidation = React.useCallback(
    (date: Date): boolean => {
      const dateKey = date.toISOString().split("T")[0]
      return liquidationDataByDate.has(dateKey)
    },
    [liquidationDataByDate]
  )

  /**
   * Obtém todas as datas com liquidação em um intervalo
   */
  const getLiquidationDates = React.useCallback(
    (startDate: Date, endDate: Date): Date[] => {
      const dates: Date[] = []
      const currentDate = new Date(startDate)

      while (currentDate <= endDate) {
        if (hasLiquidation(currentDate)) {
          dates.push(new Date(currentDate))
        }
        currentDate.setDate(currentDate.getDate() + 1)
      }

      return dates
    },
    [hasLiquidation]
  )

  return {
    selectedDate,
    setSelectedDate,
    viewMode,
    setViewMode,
    getDayData,
    hasLiquidation,
    getLiquidationDates,
    liquidationDataByDate,
    isBankBusinessDay,
    isBankHoliday,
  }
}

