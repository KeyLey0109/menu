import { MenuCategory } from "../../lib/menu-data"
import { MenuItem } from "./MenuItem"

export function MenuGrid({ category }: { category: MenuCategory }) {
  return (
    <section id={category.id} className="flex flex-col gap-8 py-12">
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4">
        <h2 className="font-serif text-4xl font-semibold tracking-tight text-slate-900">
          {category.name}
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {category.items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
