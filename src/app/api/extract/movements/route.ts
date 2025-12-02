import { NextRequest, NextResponse } from "next/server"
import { getMockMovements } from "@/lib/extract-mock"
import type { ExtractFilters } from "@/types/extract"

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

    // Parse filters from query params
    const filters: ExtractFilters = {}
    
    const periodPreset = searchParams.get("periodPreset")
    if (periodPreset) {
      filters.period = { preset: periodPreset as any }
    }

    const movementTypes = searchParams.get("movementTypes")
    if (movementTypes) {
      filters.movementTypes = movementTypes.split(",") as any[]
    }

    const origins = searchParams.get("origins")
    if (origins) {
      filters.origins = origins.split(",") as any[]
    }

    const minValue = searchParams.get("minValue")
    const maxValue = searchParams.get("maxValue")
    if (minValue || maxValue) {
      filters.valueRange = {
        min: minValue ? parseFloat(minValue) : undefined,
        max: maxValue ? parseFloat(maxValue) : undefined,
      }
    }

    const reference = searchParams.get("reference")
    if (reference) {
      filters.reference = reference
    }

    // Por enquanto retorna dados mockados
    // Quando o backend estiver disponível, substituir por chamada real
    const movements = getMockMovements(organizationId, filters)

    return NextResponse.json({ movements })
  } catch (error) {
    console.error("Error fetching movements:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching movements" },
      { status: 500 }
    )
  }
}


