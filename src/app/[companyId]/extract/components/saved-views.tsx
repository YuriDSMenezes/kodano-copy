"use client"

import * as React from "react"
import { Save, Trash2, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useSavedViews } from "@/app/[companyId]/financial/hooks/use-saved-views"
import type { ExtractFilters } from "@/types/extract"

interface SavedViewsProps {
  currentFilters: ExtractFilters
  onViewSelect: (filters: ExtractFilters) => void
}

export function SavedViews({ currentFilters, onViewSelect }: SavedViewsProps) {
  const { views, saveView, deleteView, isLoading } = useSavedViews()
  const [isSheetOpen, setIsSheetOpen] = React.useState(false)
  const [viewName, setViewName] = React.useState("")
  const [viewDescription, setViewDescription] = React.useState("")
  const [isSaving, setIsSaving] = React.useState(false)

  const handleSaveView = async () => {
    if (!viewName.trim()) return

    try {
      setIsSaving(true)
      await saveView(viewName, viewDescription, currentFilters)
      setViewName("")
      setViewDescription("")
      setIsSheetOpen(false)
    } catch (error) {
      console.error("Erro ao salvar visão:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteView = async (viewId: string) => {
    if (confirm("Tem certeza que deseja deletar esta visão?")) {
      try {
        await deleteView(viewId)
      } catch (error) {
        console.error("Erro ao deletar visão:", error)
      }
    }
  }

  const handleSelectView = (filters: ExtractFilters) => {
    onViewSelect(filters)
  }

  return (
    <div className="flex items-center gap-2">
      {views.length > 0 && (
        <Select
          onValueChange={(value) => {
            const view = views.find((v) => v.id === value)
            if (view) {
              handleSelectView(view.filters)
            }
          }}
        >
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Selecione uma visão" />
          </SelectTrigger>
          <SelectContent>
            {views.map((view) => (
              <SelectItem key={view.id} value={view.id}>
                {view.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Salvar como visão
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Salvar Visão</SheetTitle>
            <SheetDescription>
              Salve os filtros atuais como uma visão para uso futuro
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="view-name">Nome da visão</Label>
              <Input
                id="view-name"
                value={viewName}
                onChange={(e) => setViewName(e.target.value)}
                placeholder="Ex: Visão Financeiro"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="view-description">Descrição (opcional)</Label>
              <Input
                id="view-description"
                value={viewDescription}
                onChange={(e) => setViewDescription(e.target.value)}
                placeholder="Descrição da visão"
              />
            </div>
            <Button
              onClick={handleSaveView}
              disabled={!viewName.trim() || isSaving}
              className="w-full"
            >
              {isSaving ? "Salvando..." : "Salvar"}
            </Button>
          </div>

          {views.length > 0 && (
            <div className="mt-8 space-y-2">
              <h3 className="text-sm font-semibold">Visões salvas</h3>
              <div className="space-y-2">
                {views.map((view) => (
                  <div
                    key={view.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium">{view.name}</p>
                      {view.description && (
                        <p className="text-xs text-muted-foreground">
                          {view.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSelectView(view.filters)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteView(view.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

