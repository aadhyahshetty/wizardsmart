const posts = [
  { id: 1, title: 'Choosing Your First Wand', excerpt: 'Length, core, and temperament—what matters most.', date: '2025-08-01' },
  { id: 2, title: 'Potion Safety 101', excerpt: 'Handle elixirs with care and proper storage.', date: '2025-08-10' },
]
export default function Blog(){
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">Enchanted Journal</h1>
      <div className="grid gap-4">
        {posts.map(p => (
          <article key={p.id} className="card p-5">
            <div className="text-xs opacity-60">{p.date}</div>
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="opacity-80">{p.excerpt}</p>
            <button className="btn btn-outline mt-3">Read more</button>
          </article>
        ))}
      </div>
    </div>
  )
}