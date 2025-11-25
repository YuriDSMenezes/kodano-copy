import { describe, it, expect } from "vitest"
import { normalizeColors } from "../chart-colors"

describe("normalizeColors", () => {
  it("should keep colors that are already in correct format (var())", () => {
    const colors = ["var(--dashboard-primary)", "var(--dashboard-success)"]

    const result = normalizeColors(colors)

    expect(result).toEqual(["var(--dashboard-primary)", "var(--dashboard-success)"])
  })

  it("should keep colors that are already in correct format (#)", () => {
    const colors = ["#FF0000", "#00FF00", "#0000FF"]

    const result = normalizeColors(colors)

    expect(result).toEqual(["#FF0000", "#00FF00", "#0000FF"])
  })

  it("should convert colors with -- to var(--)", () => {
    const colors = ["--dashboard-primary", "--dashboard-success"]

    const result = normalizeColors(colors)

    expect(result).toEqual(["var(--dashboard-primary)", "var(--dashboard-success)"])
  })

  it("should return colors without modification if they don't start with var(, # or --", () => {
    const colors = ["red", "blue", "green"]

    const result = normalizeColors(colors)

    expect(result).toEqual(["red", "blue", "green"])
  })

  it("should return empty array if there are no colors", () => {
    const result = normalizeColors([])

    expect(result).toEqual([])
  })

  it("should return empty array if colors is undefined", () => {
    const result = normalizeColors(undefined)

    expect(result).toEqual([])
  })

  it("should return empty array if colors is null", () => {
    const result = normalizeColors(null as any)

    expect(result).toEqual([])
  })

  it("should process multiple mixed formats", () => {
    const colors = [
      "var(--dashboard-primary)",
      "#FF0000",
      "--dashboard-success",
      "blue",
    ]

    const result = normalizeColors(colors)

    expect(result).toEqual([
      "var(--dashboard-primary)",
      "#FF0000",
      "var(--dashboard-success)",
      "blue",
    ])
  })
})

