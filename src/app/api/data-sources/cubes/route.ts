import { NextResponse } from "next/server"
import { getCubes } from "@/lib/data-sources/cubes"

export async function GET() {
  try {
    const cubes = await getCubes()
    return NextResponse.json({ cubes })
  } catch (error) {
    console.error("Error fetching cubes:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching cubes" },
      { status: 500 }
    )
  }
}

