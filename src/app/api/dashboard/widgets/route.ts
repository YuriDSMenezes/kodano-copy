import { NextRequest, NextResponse } from "next/server"
import type { DashboardWidget, CustomChartConfig } from "@/types/dashboard"

declare global {
  var mockWidgetsStorage: DashboardWidget[] | undefined
}

if (!global.mockWidgetsStorage) {
  global.mockWidgetsStorage = []
}

const mockWidgets = global.mockWidgetsStorage

export async function GET() {
  try {
    return NextResponse.json({ widgets: mockWidgets })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch widgets" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { config }: { config: CustomChartConfig } = body

    const newWidget: DashboardWidget = {
      id: config.id,
      type: "custom",
      config,
    }

    mockWidgets.push(newWidget)

    return NextResponse.json({ widget: newWidget }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create widget" },
      { status: 500 }
    )
  }
}

