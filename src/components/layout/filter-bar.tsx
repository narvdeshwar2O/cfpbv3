"use client"

import { Input } from "@/components/ui/input"
import { Filter, Calendar } from "lucide-react"
import { usePathname } from "next/navigation"

export function FilterBar() {
  const pathname = usePathname()
  const showUserIdFilter = pathname?.includes("user-wise")

  return (
    <div className="flex items-center gap-3 p-4 bg-slate-50 border-b border-slate-200 overflow-x-auto whitespace-nowrap no-scrollbar w-full">
      <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm uppercase tracking-wider shrink-0 mr-1">
        <Filter className="w-4 h-4" />
        Filters
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <label className="text-slate-600 font-medium text-sm">State</label>
          <Input className="w-48 bg-white shadow-sm" placeholder="Select State..." />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-slate-600 font-medium text-sm">District</label>
          <Input className="w-48 bg-white shadow-sm" placeholder="Select District..." />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-slate-600 font-medium text-sm">Station</label>
          <Input className="w-48 bg-white shadow-sm" placeholder="Police Station..." />
        </div>

        {showUserIdFilter && (
          <div className="flex items-center gap-2">
            <label className="text-slate-600 font-medium text-sm">User ID</label>
            <Input className="w-48 bg-white shadow-sm" placeholder="User ID..." />
          </div>
        )}
      </div>

      <div className="h-8 w-px bg-slate-200 hidden xl:block mx-1"></div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 relative">
          <label className="text-slate-600 font-medium text-sm flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-400" />
            From
          </label>
          <Input type="date" className="w-[150px] bg-white shadow-sm text-slate-600" />
        </div>

        <div className="flex items-center gap-2 relative">
          <label className="text-slate-600 font-medium text-sm">To</label>
          <Input type="date" className="w-[150px] bg-white shadow-sm text-slate-600" />
        </div>
      </div>
    </div>
  )
}
