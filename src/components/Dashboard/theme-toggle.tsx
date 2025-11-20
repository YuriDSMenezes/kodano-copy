"use client"

import * as React from "react"
import { Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme()

  // Evitar renderização até que o tema seja carregado (prevenir mismatch)
  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="text-[var(--dashboard-text-secondary)] hover:bg-[var(--dashboard-bg-light)]"
        disabled
      >
        <Sun className="w-5 h-5" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="text-[var(--dashboard-text-secondary)] hover:bg-[var(--dashboard-bg-light)]"
      aria-label={theme === "light" ? "Ativar dark mode" : "Ativar light mode"}
    >
      {theme === "light" ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </Button>
  )
}

