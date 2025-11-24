import { NextRequest, NextResponse } from "next/server"
import { fetchFromCubeCloud, convertToCubeQuery } from "@/lib/cube-cloud"
import type { DataSource } from "@/types/dashboard"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { dataSource, query } = body as {
      dataSource: DataSource
      query?: {
        aggregation?: string
        filters?: Record<string, unknown>
        groupBy?: string[]
      }
    }

    if (!dataSource) {
      return NextResponse.json(
        { error: "dataSource is required" },
        { status: 400 }
      )
    }

    const cubeQuery = convertToCubeQuery(dataSource, query || {})

    const cubeResponse = await fetchFromCubeCloud(cubeQuery)

    return NextResponse.json(cubeResponse)
  } catch (error) {
    console.error("Error fetching from Cube Cloud:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching from Cube Cloud" },
      { status: 500 }
    )
  }
}
