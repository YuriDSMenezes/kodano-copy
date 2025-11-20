"use client"

import { Chart, ChartContainer } from "../chart"

type BarData = {
  label: string
  value: number
  color?: string
}

type BarChartProps = {
  data: BarData[]
  height?: number
  maxValue?: number
  showValues?: boolean
  className?: string
}

export function BarChart({
  data,
  height = 200,
  maxValue,
  showValues = true,
  className,
}: BarChartProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value))
  const colors = [
    "#00C8DC",
    "#245E60",
    "#415A77",
    "#00C8DC",
    "#245E60",
  ]

  return (
    <Chart height={height} className={className}>
      <ChartContainer>
        <div className="flex flex-col gap-3 h-full justify-between">
          {data.map((item, index) => {
            const percentage = (item.value / max) * 100
            const color = item.color || colors[index % colors.length]

            return (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-32 text-xs text-[#415A77] font-medium shrink-0">
                  {item.label}
                </div>
                <div className="flex-1 relative">
                  <div className="h-8 bg-[#F5F7F8] rounded-md overflow-hidden">
                    <div
                      className="h-full rounded-md transition-all"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                  {showValues && (
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#25313F]">
                      {item.value.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </ChartContainer>
    </Chart>
  )
}

