import { NextRequest, NextResponse } from "next/server"
import type { SavedView } from "@/types/extract"

// Mock de visões salvas - será substituído por chamada real ao backend
const MOCK_VIEWS: SavedView[] = []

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

    // Filtrar visões por organização
    const views = MOCK_VIEWS.filter((v) => v.organizationId === organizationId)

    return NextResponse.json({ views })
  } catch (error) {
    console.error("Error fetching views:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching views" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, filters, organizationId } = body

    if (!name || !organizationId) {
      return NextResponse.json(
        { error: "name e organizationId são obrigatórios" },
        { status: 400 }
      )
    }

    // Por enquanto apenas retorna sucesso
    // Quando o backend estiver disponível, salvar no banco de dados
    const newView: SavedView = {
      id: `view-${Date.now()}`,
      name,
      description,
      filters,
      organizationId,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    MOCK_VIEWS.push(newView)

    return NextResponse.json({ view: newView }, { status: 201 })
  } catch (error) {
    console.error("Error creating view:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error creating view" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const viewId = searchParams.get("viewId")

    if (!viewId) {
      return NextResponse.json(
        { error: "viewId é obrigatório" },
        { status: 400 }
      )
    }

    // Por enquanto apenas remove do array mock
    // Quando o backend estiver disponível, deletar do banco de dados
    const index = MOCK_VIEWS.findIndex((v) => v.id === viewId)
    if (index !== -1) {
      MOCK_VIEWS.splice(index, 1)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting view:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error deleting view" },
      { status: 500 }
    )
  }
}


