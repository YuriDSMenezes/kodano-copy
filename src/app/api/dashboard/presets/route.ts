import { NextRequest, NextResponse } from "next/server"
import type { ChartPreset } from "@/types/data-source"

export async function GET(request: NextRequest) {
  try {
    const presets: ChartPreset[] = [
      {
        id: "preset_orders_count_timeline",
        title: "Total de Pedidos ao Longo do Tempo",
        description: "Visualização do número total de pedidos (orders.count) agrupados por data",
        chartType: "line",
        queryConfig: {
          cubeName: "orders",
          measures: ["orders.count"],
          timeDimensions: [
            {
              dimension: "orders.created_at",
              granularity: "day",
            },
          ],
        },
        style: {
          colors: ["#00C8DC"],
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: "preset_sales_by_payment_type",
        title: "Vendas por Tipo de Pagamento",
        description: "Distribuição de vendas (orders.line_items_sum_price) por método de pagamento",
        chartType: "donut",
        queryConfig: {
          cubeName: "orders",
          measures: ["orders.line_items_sum_price"],
          dimensions: ["orders.users_state"],
        },
        style: {
          colors: ["#00C8DC", "#10b981", "#f59e0b", "#ef4444"],
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const preset = body.preset as ChartPreset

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

