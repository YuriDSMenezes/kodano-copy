"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type SelectContextType = {
  value: string
  onValueChange: (value: string) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const SelectContext = React.createContext<SelectContextType | null>(null)

type SelectProps = {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
}

function Select({
  defaultValue,
  value: controlledValue,
  onValueChange,
  children,
}: SelectProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue || "")
  const [isOpen, setIsOpen] = React.useState(false)

  const value = controlledValue !== undefined ? controlledValue : internalValue

  const handleChange = (newValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue)
    }
    onValueChange?.(newValue)
    setIsOpen(false)
  }

  const contextValue: SelectContextType = {
    value,
    onValueChange: handleChange,
    isOpen,
    setIsOpen,
  }

  return (
    <SelectContext.Provider value={contextValue}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  )
}

function SelectTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<"button">) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectTrigger must be used within Select")

  // Find the selected item label from SelectContent
  const selectContent = React.Children.toArray(children).find(
    (child) => React.isValidElement(child) && child.type === SelectContent
  )

  let displayText = context.value || "Select"
  if (selectContent && React.isValidElement(selectContent)) {
    const items = React.Children.toArray(selectContent.props.children)
    const selectedItem = items.find((item) => {
      if (React.isValidElement(item)) {
        return item.props.value === context.value
      }
      return false
    })
    if (selectedItem && React.isValidElement(selectedItem)) {
      displayText = selectedItem.props.children || selectedItem.props.value
    }
  }

  return (
    <button
      type="button"
      onClick={() => context.setIsOpen(!context.isOpen)}
      className={cn(
        "flex h-9 w-full items-center justify-between rounded-md border border-[#E2E5E8] bg-white px-3 py-2 text-sm",
        "hover:bg-[#F5F7F8] focus:outline-none focus:ring-2 focus:ring-[#00C8DC]/40 focus:border-[#00C8DC]",
        className
      )}
      {...props}
    >
      <span className="text-[#25313F]">{displayText}</span>
      <ChevronDown className="h-4 w-4 text-[#415A77]" />
    </button>
  )
}

function SelectValue({
  placeholder,
  value,
  children,
}: {
  placeholder?: string
  value?: string
  children?: React.ReactNode
}) {
  return null
}

function SelectContent({
  children,
  ...props
}: React.ComponentProps<"div">) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectContent must be used within Select")

  if (!context.isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={() => context.setIsOpen(false)}
      />
      <div
        className="absolute z-20 mt-1 w-full rounded-md border border-[#E2E5E8] bg-white shadow-lg"
        {...props}
      >
        {children}
      </div>
    </>
  )
}

function SelectItem({
  value,
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & { value: string }) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectItem must be used within Select")

  return (
    <div
      onClick={() => context.onValueChange(value)}
      className={cn(
        "cursor-pointer px-3 py-2 text-sm text-[#25313F] hover:bg-[#F5F7F8]",
        context.value === value && "bg-[#F5F7F8] font-medium",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }

