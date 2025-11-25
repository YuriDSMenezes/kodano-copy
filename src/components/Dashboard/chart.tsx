import * as React from "react"
import { cn } from "@/lib/utils"

type ChartProps = {
  children: React.ReactNode
  className?: string
  height?: number
}

export function Chart({ children, className, height = 200 }: ChartProps) {
  return (
    <div className={cn("w-full", className)} style={{ height: `${height}px` }}>
      {children}
    </div>
  )
}

type ChartContainerProps = {
  children: React.ReactNode
  className?: string
}

export function ChartContainer({ children, className }: ChartContainerProps) {
  return <div className={cn("relative w-full h-full", className)}>{children}</div>
}

