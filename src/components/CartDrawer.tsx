// src/components/CartDrawer.tsx
import { useCart } from "../context/CartContext"

export default function CartDrawer() {
  const { items, change, remove, clear, total } = useCart()

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-bold">Your Cart</h2>
      {items.length === 0 && <p className="opacity-70">Cart is empty</p>}

      {items.map(ci => (
        <div className="card p-4 flex items-center gap-4" key={ci.product.id}>
          <img
            src={ci.product.image}
            alt={ci.product.name}
            className="w-24 h-24 object-cover rounded-xl"
          />
          <div className="flex-1">
            <div className="font-semibold">{ci.product.name}</div>
            <div className="text-sm opacity-70">
              ₹{ci.product.price} • {ci.product.category}
            </div>
            <input
              type="number"
              className="input w-20 mt-2"
              value={ci.qty}
              min={1}
              onChange={(e) =>
                change(ci.product.id, Number(e.target.value) || 1)
              }
            />
          </div>
          <button
            className="btn btn-outline"
            onClick={() => remove(ci.product.id)}
          >
            Remove
          </button>
        </div>
      ))}

      {items.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="font-bold">Total: ₹{total}</div>
          <button className="btn btn-primary w-full">Checkout</button>
          <button className="btn btn-outline w-full" onClick={clear}>
            Clear Cart
          </button>
        </div>
      )}
    </div>
  )
}
