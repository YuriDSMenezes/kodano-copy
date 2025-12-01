"use client"

import * as React from "react"
import { getMockSettlements } from "@/lib/settlement-mock"
import { useCurrentOrganization } from "@/hooks/use-current-organization"
import type { Settlement } from "@/types/settlement"

export function useSettlements() {
  const { getCurrentOrganizationId } = useCurrentOrganization()
  const orgId = React.useMemo(
    () => getCurrentOrganizationId() || "org-test",
    [getCurrentOrganizationId]
  )
  const [settlements] = React.useState<Settlement[]>(() => getMockSettlements(orgId))

  return {
    settlements,
  }
}

