"use client"

import { Chart, ChartContainer } from "../chart"

type DotChartProps = {
  data: number[]
  height?: number
  color?: string
  peakLabel?: string
  className?: string
}

export function DotChart({
  data,
  height = 60,
  color = "#00C8DC",
  peakLabel,
  className,
}: DotChartProps) {
  const maxValue = Math.max(...data)
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const peakIndex = data.indexOf(maxValue)

  return (
    <Chart height={height} className={className}>
      <ChartContainer>
        <div className="flex items-end gap-1 h-full">
          {data.map((value, index) => {
            const intensity = value / maxValue
            const isPeak = index === peakIndex

            return (
              <div
                key={index}
                className="flex-1 flex flex-col items-center gap-1"
              >
                <div
                  className="w-full rounded-sm transition-all hover:opacity-80"
                  style={{
                    height: `${intensity * 100}%`,
                    backgroundColor: isPeak ? color : `${color}40`,
                    minHeight: "4px",
                  }}
                />
                {isPeak && peakLabel && (
                  <span className="text-xs text-[#415A77] font-medium">
                    {peakLabel}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </ChartContainer>
    </Chart>
  )
}

