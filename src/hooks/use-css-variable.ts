"use client"

import { useMemo } from "react"

export function useCSSVariable(variableName: string, fallback?: string): string {
  return useMemo(() => {
    if (typeof window === "undefined") return fallback || ""
    return getComputedStyle(document.documentElement)
      .getPropertyValue(variableName)
      .trim() || fallback || ""
  }, [variableName, fallback])
}

