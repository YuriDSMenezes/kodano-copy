import { describe, it, expect, vi, beforeEach } from "vitest"
import { processChartData } from "../chart-data-processor"
import type { CustomChartConfig } from "@/types/dashboard"
import * as chartDataFetcher from "../chart-data-fetcher"
import * as chartDataProcessorUtils from "../chart-data-processor-utils"
import * as chartDataCombiner from "../chart-data-combiner"

vi.mock("../chart-data-fetcher")
vi.mock("../chart-data-processor-utils")
vi.mock("../chart-data-combiner")

describe("processChartData", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("should process data from a single query", () => {
    const config: CustomChartConfig = {
      id: "test",
      title: "Test Chart",
      type: "bar",
      queries: [
        {
          name: "transactions",
          dataSource: "transactions",
          aggregation: "sum",
        },
      ],
      style: { colors: [] },
      layout: { x: 0, y: 0, w: 4, h: 4 },
    }

    const mockDataBySource = {
      transactions: [{ name: "Jan", value: 1000 }],
    }

    const mockProcessedData = [{ name: "Jan", transactions: 1000 }]

    vi.mocked(chartDataFetcher.fetchDataFromSources).mockReturnValue(mockDataBySource)
    vi.mocked(chartDataProcessorUtils.processSingleQueryData).mockReturnValue(mockProcessedData)

    const result = processChartData(config)

    expect(result).toEqual(mockProcessedData)
    expect(chartDataFetcher.fetchDataFromSources).toHaveBeenCalledWith(config.queries)
    expect(chartDataProcessorUtils.processSingleQueryData).toHaveBeenCalledWith(
      config.queries[0],
      mockDataBySource.transactions
    )
  })

  it("should process data from multiple queries", () => {
    const config: CustomChartConfig = {
      id: "test",
      title: "Test Chart",
      type: "bar",
      queries: [
        { name: "payout", dataSource: "payout", aggregation: "sum" },
        { name: "chargeback", dataSource: "chargeback", aggregation: "sum" },
      ],
      style: { colors: [] },
      layout: { x: 0, y: 0, w: 4, h: 4 },
    }

    const mockDataBySource = {
      payout: [{ name: "Jan", value: 1000 }],
      chargeback: [{ name: "Jan", value: 100 }],
    }

    const mockIndexes = new Set(["Jan"])
    const mockCombinedData = [{ name: "Jan", payout: 1000, chargeback: 100 }]

    vi.mocked(chartDataFetcher.fetchDataFromSources).mockReturnValue(mockDataBySource)
    vi.mocked(chartDataCombiner.collectAllIndexes).mockReturnValue(mockIndexes)
    vi.mocked(chartDataCombiner.combineMultipleQueriesData).mockReturnValue(mockCombinedData)

    const result = processChartData(config)

    expect(result).toEqual(mockCombinedData)
    expect(chartDataCombiner.collectAllIndexes).toHaveBeenCalledWith(
      config.queries,
      mockDataBySource
    )
    expect(chartDataCombiner.combineMultipleQueriesData).toHaveBeenCalledWith(
      config.queries,
      mockDataBySource,
      mockIndexes
    )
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

    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {})

    const result = processChartData(config)

    expect(result).toEqual([])
    expect(consoleSpy).toHaveBeenCalled()

    consoleSpy.mockRestore()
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

    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {})

    const result = processChartData(config)

    expect(result).toEqual([])
    expect(consoleSpy).toHaveBeenCalled()

    consoleSpy.mockRestore()
  })
})

