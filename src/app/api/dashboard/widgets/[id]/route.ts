import { NextRequest, NextResponse } from "next/server"
import type { CustomChartConfig, DashboardWidget } from "@/types/dashboard"

declare global {
  var mockWidgetsStorage: DashboardWidget[] | undefined
}

if (!global.mockWidgetsStorage) {
  global.mockWidgetsStorage = []
}

const mockWidgets = global.mockWidgetsStorage

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const resolvedParams = await Promise.resolve(params)
    const body = await request.json()
    const { config }: { config: CustomChartConfig } = body

    const widgetIndex = mockWidgets.findIndex((w) => w.id === resolvedParams.id)
    if (widgetIndex === -1) {
      return NextResponse.json({ error: "Widget not found" }, { status: 404 })
    }

    mockWidgets[widgetIndex] = {
      ...mockWidgets[widgetIndex],
      config: {
        ...config,
        updatedAt: new Date().toISOString(),
      },
    }

    return NextResponse.json({ widget: mockWidgets[widgetIndex] })
  } catch (error) {
    console.error("Error updating widget:", error)
    return NextResponse.json(
      { error: "Failed to update widget" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const resolvedParams = await Promise.resolve(params)
    const widgetIndex = mockWidgets.findIndex((w) => w.id === resolvedParams.id)
    
    if (widgetIndex === -1) {
      return NextResponse.json({ error: "Widget not found" }, { status: 404 })
    }

    mockWidgets.splice(widgetIndex, 1)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting widget:", error)
    return NextResponse.json(
      { error: "Failed to delete widget" },
      { status: 500 }
    )
  }
}

