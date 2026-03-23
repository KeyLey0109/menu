import Image from "next/image"
import { MenuItem as MenuItemType } from "../../lib/menu-data"

export function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div className="group flex flex-col gap-3">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-serif text-lg font-medium tracking-tight text-slate-900">
          {item.name}
        </h3>
        <p className="text-sm font-bold text-brand-accent">
          {item.price}
        </p>
      </div>
    </div>
  )
}
