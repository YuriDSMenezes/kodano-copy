import { NextRequest, NextResponse } from "next/server"
import { getDimensions, getTimeDimensions } from "@/lib/data-sources/dimensions"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ cubeName: string }> }
) {
  try {
    const { cubeName } = await params
    const searchParams = request.nextUrl.searchParams
    const timeOnly = searchParams.get("timeOnly") === "true"

    if (timeOnly) {
      const timeDimensions = await getTimeDimensions(cubeName)
      return NextResponse.json({ dimensions: timeDimensions })
    }

    const dimensions = await getDimensions(cubeName)
    return NextResponse.json({ dimensions })
  } catch (error) {
    console.error(`Error fetching dimensions for cube ${await params.then((p) => p.cubeName)}:`, error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error fetching dimensions" },
      { status: 500 }
    )
  }
}

