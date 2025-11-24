import { NextRequest, NextResponse } from "next/server"
import type { ChartPreset } from "@/types/data-source"

/**
 * Busca gráficos pré-montados do backend do usuário
 */
export async function GET(request: NextRequest) {
  try {
    // TODO: Implementar chamada real ao backend
    // Por enquanto, retorna array vazio
    const presets: ChartPreset[] = []

    // Exemplo de como seria a chamada:
    // const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    // const response = await fetch(`${backendUrl}/api/dashboard/presets`, {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // })
    // const presets = await response.json()

    return NextResponse.json({ presets })
  } catch (error) {
    console.error("Error fetching presets:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching presets" },
      { status: 500 }
    )
  }
}

/**
 * Salva um novo preset no backend
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const preset = body.preset as ChartPreset

    // TODO: Implementar chamada real ao backend
    // const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    // const response = await fetch(`${backendUrl}/api/dashboard/presets`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${token}`,
    //   },
    //   body: JSON.stringify({ preset }),
    // })
    // const savedPreset = await response.json()

    return NextResponse.json({ preset })
  } catch (error) {
    console.error("Error saving preset:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error saving preset" },
      { status: 500 }
    )
  }
}

