import { Link, NavLink } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useState } from "react"
import AuthModal from "./AuthModal"

export default function Navbar() {
  const { items } = useCart()
  const [open, setOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  // safer reduce with initial type number
  const cartCount = items.reduce((s: number, i) => s + i.qty, 0)

  return (
    <>
      <header className="sticky top-0 z-40 bg-black/40 backdrop-blur border-b border-mulberry/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* 👇 Store name */}
          <Link
            to="/"
            className="font-display text-2xl tracking-wide flex items-center gap-2"
          >
            Wizards of Waverly Place
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/" className={({ isActive }) => (isActive ? "underline" : "")}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "underline" : "")}>
              About
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => (isActive ? "underline" : "")}>
              Shop
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "underline" : "")}>
              Contact
            </NavLink>
            <NavLink to="/secret" className={({ isActive }) => (isActive ? "underline" : "")}>
              Secret Chamber
            </NavLink>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <Link to="/cart" className="btn btn-primary text-sm">
              🛒 Cart ({cartCount})
            </Link>
            <button
              className="btn btn-outline text-sm flex items-center gap-1"
              onClick={() => setAuthOpen(true)}
            >
              Login
            </button>
            <button
              className="md:hidden btn btn-outline text-sm"
              onClick={() => setOpen(o => !o)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {open && (
          <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
            <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to="/products" onClick={() => setOpen(false)}>Shop</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
            <NavLink to="/secret" onClick={() => setOpen(false)}>Secret Chamber</NavLink>
          </div>
        )}
      </header>

      {/* 👇 Auth Modal */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
