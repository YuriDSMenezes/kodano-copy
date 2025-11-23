import { describe, it, expect } from "vitest"
import { extractCategories } from "../chart-categories"
import type { CustomChartConfig } from "@/types/dashboard"

describe("extractCategories", () => {
  it("should extract query names", () => {
    const config: CustomChartConfig = {
      id: "test",
      title: "Test Chart",
      type: "bar",
      queries: [
        { name: "payout", dataSource: "payout", aggregation: "sum" },
        { name: "chargeback", dataSource: "chargeback", aggregation: "sum" },
        { name: "transactions", dataSource: "transactions", aggregation: "sum" },
      ],
      style: { colors: [] },
      layout: { x: 0, y: 0, w: 4, h: 4 },
    }

    const result = extractCategories(config)

    expect(result).toEqual(["payout", "chargeback", "transactions"])
  })

  it("should filter empty values", () => {
    const config: CustomChartConfig = {
      id: "test",
      title: "Test Chart",
      type: "bar",
      queries: [
        { name: "payout", dataSource: "payout", aggregation: "sum" },
        { name: "", dataSource: "chargeback", aggregation: "sum" },
        { name: "transactions", dataSource: "transactions", aggregation: "sum" },
      ],
      style: { colors: [] },
      layout: { x: 0, y: 0, w: 4, h: 4 },
    }

    const result = extractCategories(config)

    expect(result).toEqual(["payout", "transactions"])
  })

  it("should return empty array if there are no queries", () => {
    const config: CustomChartConfig = {
      id: "test",
      title: "Test Chart",
      type: "bar",
      queries: [],
      style: { colors: [] },
      layout: { x: 0, y: 0, w: 4, h: 4 },
    }

    const result = extractCategories(config)

    expect(result).toEqual([])
  })

  it("should return empty array if queries is null or undefined", () => {
    const config = {
      id: "test",
      title: "Test Chart",
      type: "bar" as const,
      queries: null as any,
      style: { colors: [] },
      layout: { x: 0, y: 0, w: 4, h: 4 },
    }

    const result = extractCategories(config)

    expect(result).toEqual([])
  })
})

