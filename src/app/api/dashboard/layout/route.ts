import { NextRequest, NextResponse } from "next/server"
import type { WidgetLayout } from "@/types/dashboard"

declare global {
  var mockLayoutStorage: Record<string, WidgetLayout> | undefined
}

if (!global.mockLayoutStorage) {
  global.mockLayoutStorage = {}
}

const mockLayout = global.mockLayoutStorage

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { layouts }: { layouts: Record<string, WidgetLayout> } = body

    // Atualizar layout de cada widget
    Object.entries(layouts).forEach(([widgetId, layout]) => {
      mockLayout[widgetId] = layout
    })

    return NextResponse.json({ success: true, layouts: mockLayout })
  } catch (error) {
    console.error("Error updating layout:", error)
    return NextResponse.json(
      { error: "Failed to update layout" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    return NextResponse.json({ layouts: mockLayout })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch layout" },
      { status: 500 }
    )
  }
}

