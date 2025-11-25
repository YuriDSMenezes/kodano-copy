"use client"

import * as React from "react"

type Theme = "light" | "dark"

const THEME_STORAGE_KEY = "theme"

export function useTheme() {
  const [theme, setTheme] = React.useState<Theme>("light")
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    
    // Verificar localStorage ou preferência do sistema
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null
    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
    
    const initialTheme = storedTheme || systemPreference
    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  const applyTheme = React.useCallback((newTheme: Theme) => {
    const root = document.documentElement
    if (newTheme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [])

  const toggleTheme = React.useCallback(() => {
    const newTheme: Theme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem(THEME_STORAGE_KEY, newTheme)
    applyTheme(newTheme)
  }, [theme, applyTheme])

  return {
    theme,
    toggleTheme,
    mounted,
  }
}

