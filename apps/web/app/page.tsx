"use client"

import { useState, useEffect, useRef } from "react"
import { MENU_DATA } from "../lib/menu-data"
import { MenuSidebar } from "../components/menu/MenuSidebar"
import { MenuGrid } from "../components/menu/MenuGrid"

export default function Page() {
  const [activeCategory, setActiveCategory] = useState(MENU_DATA[0].id)
  const isScrollingRef = useRef(false)

  const handleCategorySelect = (id: string) => {
    isScrollingRef.current = true
    setActiveCategory(id)
    const element = document.getElementById(id)
    if (element) {
      const top = element.offsetTop - 40
      window.scrollTo({ top, behavior: "smooth" })
      
      setTimeout(() => {
        isScrollingRef.current = false
      }, 1000)
    }
  }

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      if (isScrollingRef.current) return

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    MENU_DATA.forEach((category) => {
      const element = document.getElementById(category.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="flex min-h-svh bg-brand-background">
      <MenuSidebar 
        categories={MENU_DATA} 
        activeCategory={activeCategory}
        onCategorySelect={handleCategorySelect}
      />
      
      <main className="flex-1 lg:ml-[280px]">
        <div className="container mx-auto px-6 py-12 lg:px-12">
          {MENU_DATA.map((category) => (
            <MenuGrid key={category.id} category={category} />
          ))}
        </div>
      </main>
    </div>
  )
}
