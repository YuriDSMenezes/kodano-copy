import { NextRequest, NextResponse } from "next/server"
import { getMeasures } from "@/lib/data-sources/measures"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ cubeName: string }> }
) {
  try {
    const { cubeName } = await params
    const measures = await getMeasures(cubeName)
    return NextResponse.json({ measures })
  } catch (error) {
    console.error(`Error fetching measures for cube ${await params.then((p) => p.cubeName)}:`, error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching measures" },
      { status: 500 }
    )
  }
}

