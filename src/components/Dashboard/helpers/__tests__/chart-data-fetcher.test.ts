import { describe, it, expect, vi, beforeEach } from "vitest"
import { fetchDataFromSources } from "../chart-data-fetcher"
import type { ChartQuery } from "@/types/dashboard"
import * as dashboardMock from "@/mock/dashboard"

vi.mock("@/mock/dashboard", () => ({
  getDataBySource: vi.fn(),
}))

describe("fetchDataFromSources", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("should return data from multiple sources", () => {
    const queries: ChartQuery[] = [
      {
        name: "query1",
        dataSource: "payout",
        aggregation: "sum",
      },
      {
        name: "query2",
        dataSource: "chargeback",
        aggregation: "sum",
      },
    ]

    const mockPayoutData = [{ name: "Jan", value: 1000 }]
    const mockChargebackData = [{ name: "Jan", value: 500 }]

    vi.mocked(dashboardMock.getDataBySource)
      .mockReturnValueOnce(mockPayoutData)
      .mockReturnValueOnce(mockChargebackData)

    const result = fetchDataFromSources(queries)

    expect(result).toEqual({
      payout: mockPayoutData,
      chargeback: mockChargebackData,
    })
    expect(dashboardMock.getDataBySource).toHaveBeenCalledTimes(2)
  })

  it("should handle errors in individual sources", () => {
    const queries: ChartQuery[] = [
      {
        name: "query1",
        dataSource: "payout",
        aggregation: "sum",
      },
      {
        name: "query2",
        dataSource: "invalid",
        aggregation: "sum",
      },
    ]

    const mockPayoutData = [{ name: "Jan", value: 1000 }]

    vi.mocked(dashboardMock.getDataBySource)
      .mockReturnValueOnce(mockPayoutData)
      .mockImplementationOnce(() => {
        throw new Error("Invalid source")
      })

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {})

    const result = fetchDataFromSources(queries)

    expect(result).toEqual({
      payout: mockPayoutData,
    })
    expect(consoleSpy).toHaveBeenCalled()

    consoleSpy.mockRestore()
  })

  it("should return empty object if there are no queries", () => {
    const result = fetchDataFromSources([])
    expect(result).toEqual({})
    expect(dashboardMock.getDataBySource).not.toHaveBeenCalled()
  })
})

