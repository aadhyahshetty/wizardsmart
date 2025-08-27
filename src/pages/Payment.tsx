// src/pages/Payment.tsx
import { useCart } from "../context/CartContext"

export default function Payment() {
  const { total } = useCart()

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Payment</h1>
      <p className="mb-2">Your total: ₹{total}</p>
      <button className="btn btn-primary">Proceed to Pay</button>
    </div>
  )
}
