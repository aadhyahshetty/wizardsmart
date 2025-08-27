import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import type { Product } from '../data/products'

export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart()

  // Format price in Indian Rupees
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(p.price)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card overflow-hidden group"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{p.name}</h3>
          <span className="font-semibold">{formattedPrice}</span>
        </div>
        <p className="text-sm opacity-80 line-clamp-2">{p.description}</p>
        <div className="flex gap-2 flex-wrap">
          {p.badges?.map((b) => (
            <span
              key={b}
              className="text-xs px-2 py-0.5 rounded-full bg-orchid/30 border border-orchid/40"
            >
              {b}
            </span>
          ))}
        </div>
        <button className="btn btn-primary mt-2" onClick={() => add(p, 1)}>
          Add to cart
        </button>
      </div>
    </motion.div>
  )
}
