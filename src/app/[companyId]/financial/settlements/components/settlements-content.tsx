"use client"

import * as React from "react"
import { SettlementsTable } from "./settlements-table"
import type { Settlement } from "@/types/settlement"

interface SettlementsContentProps {
  settlements: Settlement[]
}

export function SettlementsContent({ settlements }: SettlementsContentProps) {
  return (
    <div className="space-y-4">
      <SettlementsTable settlements={settlements} />
    </div>
  )
}

