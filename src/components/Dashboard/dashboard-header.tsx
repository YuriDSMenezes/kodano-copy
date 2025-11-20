import { Search, Bell, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DateRangeFilter } from "./Filters/date-range-filter"
import { ThemeToggle } from "./theme-toggle"

type DashboardHeaderProps = {
  startDate: string
  endDate: string
  onDateChange?: (start: string, end: string) => void
}

export function DashboardHeader({
  startDate,
  endDate,
  onDateChange,
}: DashboardHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-8 flex-1">
        <h1 className="text-2xl font-bold text-[var(--dashboard-primary)]">Finance</h1>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--dashboard-text-secondary)]" />
          <Input
            type="text"
            placeholder="Search"
            className="pl-10 pr-20 border-[var(--dashboard-border)] focus:border-[var(--dashboard-primary)] focus:ring-[var(--dashboard-primary)]/40"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--dashboard-text-secondary)]">
            ⌘ + F
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          onDateChange={onDateChange}
        />
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          className="text-[var(--dashboard-text-secondary)] hover:bg-[var(--dashboard-bg-light)] relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </Button>
        <Button
          variant="outline"
          className="border-[var(--dashboard-border)] text-[var(--dashboard-text-primary)] hover:bg-[var(--dashboard-bg-light)]"
        >
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </Button>
        <Button
          variant="outline"
          className="border-[var(--dashboard-border)] text-[var(--dashboard-text-primary)] hover:bg-[var(--dashboard-bg-light)]"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>
    </div>
  )
}

