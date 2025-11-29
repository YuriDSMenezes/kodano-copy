"use client"

import * as React from "react"
import { SettlementsTable } from "./settlements-table"
import { getMockSettlements } from "@/lib/settlement-mock"
import { useCurrentOrganization } from "@/hooks/use-current-organization"

export function SettlementsPage() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const orgId = React.useMemo(
    () => getCurrentOrganizationId() || "org-test",
    [getCurrentOrganizationId]
  )
  const [settlements] = React.useState(() => getMockSettlements(orgId))

  return (
    <div className="space-y-4">
      <SettlementsTable settlements={settlements} />
    </div>
  )
}

