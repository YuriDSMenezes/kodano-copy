import { describe, it, expect } from "vitest"
import { processDonutData } from "../chart-donut"
import type { ChartDataItem } from "../types"

describe("processDonutData", () => {
  it("should process data for donut format", () => {
    const chartData: ChartDataItem[] = [
      { name: "Jan", transactions: 1000 },
      { name: "Feb", transactions: 2000 },
      { name: "Mar", transactions: 1500 },
    ]

    const categories = ["transactions"]

    const result = processDonutData(chartData, categories)

    expect(result).toEqual([
      { name: "Jan", value: 1000 },
      { name: "Feb", value: 2000 },
      { name: "Mar", value: 1500 },
    ])
  })

  it("should use first category if available", () => {
    const chartData: ChartDataItem[] = [
      { name: "Jan", payout: 1000, chargeback: 500 },
      { name: "Feb", payout: 2000, chargeback: 300 },
    ]

    const categories = ["payout", "chargeback"]

    const result = processDonutData(chartData, categories)

    expect(result).toEqual([
      { name: "Jan", value: 1000 },
      { name: "Feb", value: 2000 },
    ])
  })

  it("should use fallback for values when category is not available", () => {
    const chartData: ChartDataItem[] = [
      { name: "Jan", value: 1000 },
      { name: "Feb", otherValue: 2000 },
    ]

    const categories: string[] = []

    const result = processDonutData(chartData, categories)

    expect(result).toEqual([
      { name: "Jan", value: 1000 },
      { name: "Feb", value: 2000 },
    ])
  })

  it("should use fallback for name when not available", () => {
    const chartData: ChartDataItem[] = [
      { transactions: 1000 },
      { transactions: 2000 },
    ]

    const categories = ["transactions"]

    const result = processDonutData(chartData, categories)

    expect(result).toEqual([
      { name: "1000", value: 1000 },
      { name: "2000", value: 2000 },
    ])
  })

  it("should use value 0 when no numeric value is found", () => {
    const chartData: ChartDataItem[] = [
      { name: "Jan", label: "test" },
    ]

    const categories: string[] = []

    const result = processDonutData(chartData, categories)

    expect(result).toEqual([
      { name: "Jan", value: 0 },
    ])
  })

  it("should return empty array when chartData is empty", () => {
    const result = processDonutData([], [])

    expect(result).toEqual([])
  })
})

