import { useState } from 'react'
import PortalModal from '../components/PortalModal'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'  // ✅ import shared products

function Crystal({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="relative w-28 h-28 rounded-2xl border border-white/10 bg-gradient-to-br from-[var(--orchid)]/20 to-[var(--mulberry)]/20 shadow-[0_10px_30px_rgba(120,0,255,0.25)] animate-float"
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className="absolute inset-0 blur-xl opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.35), transparent 60%)' }}
      />
      <div className="absolute inset-0 flex items-center justify-center text-3xl">🔮</div>
    </div>
  )
}

export default function SecretPage() {
  const [portalOpen, setPortalOpen] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const { add } = useCart()

  return (
    <div className="min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <header className="flex items-center justify-between gap-4">
          <h1 className="font-display text-4xl">The Secret Chamber</h1>
        </header>

        {!unlocked ? (
          <div className="mt-8 card p-6">
            <p className="opacity-80">
              Only those who answer the riddle may enter. When the portal opens, speak your truth.
            </p>
            <ul className="list-disc pl-5 mt-3 text-sm opacity-70">
              <li>Tip: Spelling matters a little, but case doesn’t.</li>
              <li>This gate will appear every time you reload the page.</li>
            </ul>

            <button
              className="btn btn-primary mt-4"
              onClick={() => setPortalOpen(true)}
            >
              Open Portal
            </button>
          </div>
        ) : (
          <section className="mt-8">
            <div className="rounded-3xl p-8 border border-white/10 bg-[radial-gradient(1200px_600px_at_10%_10%,rgba(140,62,255,0.12),transparent),radial-gradient(1000px_600px_at_90%_30%,rgba(255,0,120,0.10),transparent)]">
              <h2 className="font-display text-3xl mb-2">Welcome, magical being</h2>
              <p className="opacity-80 max-w-2xl">
                Beyond the veil lies a sanctum of rare artifacts and whispered lore.
                Tread softly; the air is thick with old magic.
              </p>

              {/* === Product Grid === */}
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                {products.map(p => (
                  <div key={p.id} className="card overflow-hidden">
                    <img src={p.image} className="h-40 w-full object-cover" />
                    <div className="p-4">
                      <h3 className="font-semibold">{p.name}</h3>
                      <p className="text-sm opacity-80">{p.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-bold text-orchid">${p.price}</span>
                        <button
                          className="btn btn-outline"
                          onClick={() => add(p)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* === Crystals === */}
              <div className="mt-8 grid grid-cols-3 gap-6 place-items-center">
                <Crystal delay={0} />
                <Crystal delay={0.6} />
                <Crystal delay={1.1} />
              </div>

              {/* === Secret Code === */}
              <div className="mt-8 p-5 rounded-2xl border border-white/10 bg-white/60 dark:bg-black/30">
                <div className="font-mono text-sm">
                  Secret Code for the Worthy: <span className="font-semibold">MOONBEAM10</span>
                </div>
                <div className="text-xs opacity-70">
                  Apply during checkout for 10% off chamber items.
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Modal Riddle */}
      <PortalModal
        open={portalOpen && !unlocked}
        onClose={() => setPortalOpen(false)}
        onUnlocked={() => { setPortalOpen(false); setUnlocked(true) }}
      />
    </div>
  )
}
