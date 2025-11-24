import { NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/data-sources/query-executor"
import type { DataQuery } from "@/types/data-source"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const query = body.query as DataQuery

    if (!query || !query.measures || query.measures.length === 0) {
      return NextResponse.json(
        { error: "Query must have at least one measure" },
        { status: 400 }
      )
    }

    const result = await executeQuery(query)
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error executing query:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error executing query" },
      { status: 500 }
    )
  }
}

