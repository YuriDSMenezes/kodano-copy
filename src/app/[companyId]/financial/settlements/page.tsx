"use client"

import { Title } from "@/components/Title"
import { useSettlements } from "./hooks/use-settlements"
import { SettlementsContent } from "./components/settlements-content"

export default function SettlementsPage() {
  const { settlements } = useSettlements()

  return (
    <div>
      <Title
        title="Liquidações"
        subtitle="Acompanhe todas as liquidações e recebimentos"
      />
      <SettlementsContent settlements={settlements} />
    </div>
  )
}

