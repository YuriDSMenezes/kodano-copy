"use client"

import { Chart, ChartContainer } from "../chart"

type LineDataPoint = {
  month: string
  value: number
}

type LineChartProps = {
  data: LineDataPoint[]
  height?: number
  color?: string
  highlightValue?: number
  className?: string
}

export function LineChart({
  data,
  height = 200,
  color = "#00C8DC",
  highlightValue,
  className,
}: LineChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value))
  const minValue = Math.min(...data.map((d) => d.value))
  const range = maxValue - minValue || 1

  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = 100 - ((point.value - minValue) / range) * 80 - 10
    return { x, y, value: point.value }
  })

  const pathData = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ")

  return (
    <Chart height={height} className={className}>
      <ChartContainer>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`${pathData} L 100 100 L 0 100 Z`}
            fill="url(#lineGradient)"
          />
          <path
            d={pathData}
            fill="none"
            stroke={color}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="1"
              fill={color}
              className="hover:r-1.5 transition-all"
            />
          ))}
          {highlightValue !== undefined && (
            <text
              x={points[points.length - 1]?.x}
              y={points[points.length - 1]?.y - 5}
              fill={color}
              fontSize="3"
              fontWeight="bold"
              textAnchor="middle"
            >
              {highlightValue}%
            </text>
          )}
        </svg>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-[#415A77] px-1">
          {data.map((point, index) => (
            <span key={index}>{point.month}</span>
          ))}
        </div>
      </ChartContainer>
    </Chart>
  )
}

