import { redirect } from "next/navigation"

export default function FinancialPage({
  params,
}: {
  params: { companyId: string }
}) {
  redirect(`/${params.companyId}/financial/extract`)
}
