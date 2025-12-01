"use client"

import { Title } from "@/components/Title"
import { useMovimentations } from "./hooks/use-movimentations"
import { AccountMovements } from "./components/account-movements"
import { useRouter } from "next/navigation"

export default function MovimentationsPage() {
  const {
    transactions,
    transactionType,
    period,
    handleTypeChange,
    handlePeriodChange,
    handleExport,
    handleAccessCalendar,
  } = useMovimentations()
  
  const router = useRouter()

  const handleAccessCalendarWithNavigation = () => {
    handleAccessCalendar()
    // TODO: Navegar para a página de calendário quando a rota estiver pronta
    // router.push(`/${params.companyId}/financial/calendar`)
  }

  return (
    <div>
      <Title
        title="Movimentações"
        subtitle="Acompanhe todas as movimentações da sua conta"
      />
      <AccountMovements
        transactions={transactions}
        transactionType={transactionType}
        period={period}
        onTypeChange={handleTypeChange}
        onPeriodChange={handlePeriodChange}
        onExport={handleExport}
        onAccessCalendar={handleAccessCalendarWithNavigation}
      />
    </div>
  )
}

