"use client"

import { Area, AreaChart, ResponsiveContainer } from "recharts"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const data = [
  { value: 72.433 },
  { value: 68.662 },
  { value: 64.891 },
  { value: 55.65 },
  { value: 46.409 },
  { value: 31.697 },
  { value: 31.8 },
  { value: 31.903 },
  { value: 46.82 },
  { value: 56.533 },
  { value: 66.247 },
  { value: 70.757 },
  { value: 61.833 },
  { value: 52.91 },
  { value: 30.553 },
  { value: 17.667 },
  { value: 4.781 },
  { value: 1.366 },
  { value: 8.833 },
  { value: 16.301 },
  { value: 34.65 },
  { value: 53 },
]

export function IncomeCard() {
  return (
    <Card className="col-span-2 max-lg:col-span-full [&>[data-slot=card-content]]:lg:max-xl:flex-col [&>[data-slot=card-content]]:lg:max-xl:pr-6">
      <CardContent className="px-6 flex flex-1 items-center justify-between gap-4 pr-0">
        <div className="flex shrink-0 flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm">Income this month</span>
            <span className="text-3xl font-semibold">$5,280</span>
          </div>
          <div className="flex gap-3">
            <Badge
              data-slot="badge"
              className="border-transparent bg-primary/10 text-primary rounded-sm"
            >
              +12.2%
            </Badge>
            <span className="text-muted-foreground text-sm">vs Last month</span>
          </div>
        </div>
        <div
          data-slot="chart"
          data-chart="chart-income"
          className="[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border flex aspect-video justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden max-h-26.5 w-full max-w-70 flex-1 max-sm:max-w-35"
        >
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <AreaChart
              data={data}
              margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fillIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="10%" stopColor="var(--primary)" stopOpacity={1} />
                  <stop offset="90%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--primary)"
                fill="url(#fillIncome)"
                fillOpacity={0.6}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}