import { NextRequest, NextResponse } from "next/server"
import { fetchCubeCloudMeta } from "@/lib/cube-cloud"

export async function GET(request: NextRequest) {
  try {
    const meta = await fetchCubeCloudMeta()
    return NextResponse.json(meta)
  } catch (error) {
    console.error("Error fetching Cube Cloud meta:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching Cube Cloud meta" },
      { status: 500 }
    )
  }
}
