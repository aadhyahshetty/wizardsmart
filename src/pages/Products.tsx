import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'

// Define product type
export type Product = {
  id: number
  name: string
  description: string
  price: number
  category: string
  image: string
  badges?: string[]
}

// Categories
const categories = ["Wands", "Brooms", "Potions", "Spells"]

// Product list (add/change images here)
const products: Product[] = [
  {
    id: 1,
    name: "Firebolt Broom",
    description: "Fastest broomstick for professional Quidditch matches.",
    price: 5000,
    category: "Brooms",
    image: "https://i.pinimg.com/1200x/2b/cf/50/2bcf506a1f9a1b4bc96a5b57bcd154e5.jpg",   // 👈 put your image path here
    badges: ["Bestseller", "Premium"]
  },
  {
    id: 2,
    name: "Elder Wand",
    description: "One of the most powerful wands ever created.",
    price:2500,
    category: "Wands",
    image: "https://i.pinimg.com/736x/96/43/4b/96434b58ed4c826a21e988da6fc91f9c.jpg",
    badges: ["Legendary"]
  },
  {
    id: 3,
    name: "Polyjuice Potion",
    description: "Transforms you into someone else for a short time.",
    price: 1900,
    category: "Potions",
    image: "https://i.pinimg.com/736x/4d/ea/02/4dea027ea6e6d7c5f0f2023a9fc92f19.jpg",
    badges: ["Limited Edition"]
  }
]

export default function ProductsPage() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<string>('All')
  const [sort, setSort] = useState<string>('featured')

  const filtered = useMemo(() => {
    let list: Product[] = products
    if (cat !== 'All') list = list.filter(p => p.category === cat)
    if (query) list = list.filter(p => (p.name + p.description).toLowerCase().includes(query.toLowerCase()))
    if (sort === 'price-asc') list = [...list].sort((a,b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a,b) => b.price - a.price)
    return list
  }, [query, cat, sort])

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">Shop</h1>

      <div className="card p-4 mb-6 flex flex-col md:flex-row gap-3 items-center">
        <input className="input w-full md:flex-1" placeholder="Search spells, wands, brooms..." value={query} onChange={e=>setQuery(e.target.value)} />
        <select className="input" value={cat} onChange={e=>setCat(e.target.value)}>
          <option>All</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="input" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  )
}