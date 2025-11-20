"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function PromoCardWidget() {
  return (
    <div className="rounded-xl bg-gradient-to-br from-[#00C8DC] to-[#245E60] p-6 text-white shadow-lg">
      <h3 className="text-lg font-semibold mb-2">
        Stay Ahead with Real-Time Financial Intelligence
      </h3>
      <p className="text-sm text-white/90 mb-4">
        Get instant insights and make smarter financial decisions with our advanced analytics.
      </p>
      <Button
        variant="outline"
        className="bg-white text-[#00C8DC] border-white hover:bg-white/90"
      >
        Activate
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  )
}

