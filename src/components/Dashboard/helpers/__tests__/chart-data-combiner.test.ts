import { describe, it, expect } from "vitest"
import { collectAllIndexes, combineMultipleQueriesData } from "../chart-data-combiner"
import type { ChartQuery } from "@/types/dashboard"

describe("collectAllIndexes", () => {
  it("should collect all unique indexes", () => {
    const queries: ChartQuery[] = [
      { name: "query1", dataSource: "payout", aggregation: "sum" },
      { name: "query2", dataSource: "chargeback", aggregation: "sum" },
    ]

    const dataBySource = {
      payout: [
        { name: "Jan", value: 100 },
        { name: "Feb", value: 200 },
      ],
      chargeback: [
        { name: "Jan", value: 50 },
        { name: "Mar", value: 75 },
      ],
    }

    const result = collectAllIndexes(queries, dataBySource)

    expect(result).toBeInstanceOf(Set)
    expect(Array.from(result)).toEqual(["Jan", "Feb", "Mar"])
  })

  it("should remove duplicates", () => {
    const queries: ChartQuery[] = [
      { name: "query1", dataSource: "payout", aggregation: "sum" },
      { name: "query2", dataSource: "chargeback", aggregation: "sum" },
    ]

    const dataBySource = {
      payout: [{ name: "Jan", value: 100 }],
      chargeback: [{ name: "Jan", value: 50 }],
    }

    const result = collectAllIndexes(queries, dataBySource)

    expect(Array.from(result)).toEqual(["Jan"])
  })

  it("should handle empty data", () => {
    const queries: ChartQuery[] = [
      { name: "query1", dataSource: "payout", aggregation: "sum" },
    ]

    const dataBySource = {
      payout: [],
    }

    const result = collectAllIndexes(queries, dataBySource)

    expect(Array.from(result)).toEqual([])
  })
})

describe("combineMultipleQueriesData", () => {
  it("should combine data from multiple queries", () => {
    const queries: ChartQuery[] = [
      { name: "payout", dataSource: "payout", aggregation: "sum" },
      { name: "chargeback", dataSource: "chargeback", aggregation: "sum" },
    ]

    const dataBySource = {
      payout: [
        { name: "Jan", value: 1000 },
        { name: "Feb", value: 2000 },
      ],
      chargeback: [
        { name: "Jan", value: 100 },
        { name: "Mar", value: 200 },
      ],
    }

    const allIndexes = new Set(["Jan", "Feb", "Mar"])

    const result = combineMultipleQueriesData(queries, dataBySource, allIndexes)

    expect(result).toEqual([
      { name: "Feb", payout: 2000, chargeback: 0 },
      { name: "Jan", payout: 1000, chargeback: 100 },
      { name: "Mar", payout: 0, chargeback: 200 },
    ])
  })

  it("should initialize zero values for indexes without data", () => {
    const queries: ChartQuery[] = [
      { name: "payout", dataSource: "payout", aggregation: "sum" },
    ]

    const dataBySource = {
      payout: [{ name: "Jan", value: 1000 }],
    }

    const allIndexes = new Set(["Jan", "Feb"])

    const result = combineMultipleQueriesData(queries, dataBySource, allIndexes)

    expect(result).toEqual([
      { name: "Feb", payout: 0 },
      { name: "Jan", payout: 1000 },
    ])
  })

  it("should sort results alphabetically", () => {
    const queries: ChartQuery[] = [
      { name: "payout", dataSource: "payout", aggregation: "sum" },
    ]

    const dataBySource = {
      payout: [
        { name: "Zebra", value: 100 },
        { name: "Apple", value: 200 },
        { name: "Banana", value: 300 },
      ],
    }

    const allIndexes = new Set(["Zebra", "Apple", "Banana"])

    const result = combineMultipleQueriesData(queries, dataBySource, allIndexes)

    expect(result.map((r) => r.name)).toEqual(["Apple", "Banana", "Zebra"])
  })
})

