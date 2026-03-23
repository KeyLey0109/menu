"use client"

import { MenuCategory } from "../../lib/menu-data"
import { cn } from "@workspace/ui/lib/utils"
import * as Icons from "lucide-react"

export function MenuSidebar({ 
  categories, 
  activeCategory,
  onCategorySelect 
}: { 
  categories: MenuCategory[],
  activeCategory: string,
  onCategorySelect: (id: string) => void
}) {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-[280px] flex-col bg-brand-primary p-8 text-white lg:flex">
      <div className="mb-12">
        <h1 className="font-serif text-2xl font-bold tracking-widest text-white/90">
          GRANDEUR
        </h1>
        <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase mt-1">
          Fine Dining Experience
        </p>
      </div>
      
      <nav className="flex flex-col gap-2">
        {categories.map((cat) => {
          const IconComponent = (Icons as any)[cat.icon]
          return (
            <button
              key={cat.id}
              onClick={() => onCategorySelect(cat.id)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors cursor-pointer",
                activeCategory === cat.id 
                  ? "bg-brand-sidebar-hover text-white" 
                  : "text-slate-400 hover:bg-brand-sidebar-hover/50 hover:text-white"
              )}
            >
              <IconComponent size={18} />
              {cat.name}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto border-t border-white/5 pt-8 text-[11px] text-white/20 uppercase tracking-widest">
        &copy; 2026 Grandeur Restaurant
      </div>
    </aside>
  )
}
