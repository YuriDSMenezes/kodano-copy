import { describe, it, expect } from "vitest"
import { processSingleQueryData } from "../chart-data-processor-utils"
import type { ChartQuery } from "@/types/dashboard"

describe("processSingleQueryData", () => {
  it("should process data correctly", () => {
    const query: ChartQuery = {
      name: "transactions",
      dataSource: "transactions",
      aggregation: "sum",
    }

    const sourceData = [
      { name: "Jan", value: 1000 },
      { name: "Feb", value: 2000 },
    ]

    const result = processSingleQueryData(query, sourceData)

    expect(result).toEqual([
      { name: "Jan", transactions: 1000 },
      { name: "Feb", transactions: 2000 },
    ])
  })

  it("should use fallback for name when not available", () => {
    const query: ChartQuery = {
      name: "payout",
      dataSource: "payout",
      aggregation: "sum",
    }

    const sourceData = [
      { date: "2025-01-01", amount: 500 },
      { category: "test", value: 300 },
      { id: "123", amount: 200 },
    ]

    const result = processSingleQueryData(query, sourceData)

    expect(result).toEqual([
      { name: "2025-01-01", payout: 500 },
      { name: "test", payout: 300 },
      { name: "123", payout: 200 },
    ])
  })

  it("should use fallback for value when not available", () => {
    const query: ChartQuery = {
      name: "chargeback",
      dataSource: "chargeback",
      aggregation: "sum",
    }

    const sourceData = [
      { name: "Jan", amount: 100 },
      { name: "Feb", value: 200 },
      { name: "Mar" },
    ]

    const result = processSingleQueryData(query, sourceData)

    expect(result).toEqual([
      { name: "Jan", chargeback: 100 },
      { name: "Feb", chargeback: 200 },
      { name: "Mar", chargeback: 0 },
    ])
  })

  it("should return empty array when sourceData is empty", () => {
    const query: ChartQuery = {
      name: "transactions",
      dataSource: "transactions",
      aggregation: "sum",
    }

    const result = processSingleQueryData(query, [])

    expect(result).toEqual([])
  })
})

