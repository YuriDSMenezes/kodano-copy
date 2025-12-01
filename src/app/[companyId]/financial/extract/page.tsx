"use client"

import { Title } from "@/components/Title"
import { Card } from "@/components/ui/card"
import { useExtract } from "./hooks/use-extract"
import { BalanceCards } from "./components/balance-cards"
import { ExtractTableWithMock } from "./components/extract-table-mock"

export default function ExtractPage() {
  const { filters } = useExtract()

  return (
    <div>
      <Title
        title="Extrato"
        subtitle="Visualize todas as movimentações financeiras"
      />
      <BalanceCards />
      <Card className="space-y-4 p-4 mt-4">
        <ExtractTableWithMock currentFilters={filters} />
      </Card>
    </div>
  )
}

