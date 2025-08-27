import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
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

// Same product list as ProductsPage (you can change/add images here)
const products: Product[] = [
  {
    id: 1,
    name: "Firebolt Broom",
    description: "Fastest broomstick for professional Quidditch matches.",
    price: 5000,
    category: "Brooms",
    image: "https://i.pinimg.com/1200x/2b/cf/50/2bcf506a1f9a1b4bc96a5b57bcd154e5.jpg",
    badges: ["Bestseller", "Premium"]
  },
  {
    id: 2,
    name: "Elder Wand",
    description: "One of the most powerful wands ever created.",
    price: 2500,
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

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <section className="magic-gradient">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="font-display text-5xl md:text-6xl mb-4">A Marketplace of Wonder</h1>
          <p className="max-w-2xl text-lg opacity-90 mb-6">
            Very magical, surprising, and mysterious — handcrafted wands, artisan elixirs, enchanted collectibles.
          </p>
          <div className="flex gap-3">
            <Link className="btn btn-primary" to="/products">Shop the Collection</Link>
            <Link className="btn btn-outline" to="/about">Our Story</Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-display text-3xl mb-6">Featured Items</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="card p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl">Join the Enchanted Newsletter</h3>
            <p className="opacity-80 text-sm">Whispers of new drops, secret sales, and lore.</p>
          </div>
          <form className="flex gap-2 w-full md:w-auto">
            <input className="input w-full md:w-72" placeholder="you@owlmail.com" />
            <button className="btn btn-primary" type="button">Subscribe</button>
          </form>
        </div>
      </section>
    </motion.div>
  )
}
