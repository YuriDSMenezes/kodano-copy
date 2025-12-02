import { NextRequest, NextResponse } from "next/server"
import { getMockBalance } from "@/lib/extract-mock"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const organizationId = searchParams.get("organizationId")

    if (!organizationId) {
      return NextResponse.json(
        { error: "organizationId é obrigatório" },
        { status: 400 }
      )
    }

    // Por enquanto retorna dados mockados
    // Quando o backend estiver disponível, substituir por chamada real
    const balance = getMockBalance(organizationId)

    return NextResponse.json(balance)
  } catch (error) {
    console.error("Error fetching balance:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching balance" },
      { status: 500 }
    )
  }
}


