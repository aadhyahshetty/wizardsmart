const quotes = [
  { name: 'Aurelia N.', text: 'The Elderwood Wand feels alive in my hand. Spellcasting is effortless.' },
  { name: 'Sir Corvin', text: 'Crimson Velvet Elixir gave me courage for the trials ahead.' },
  { name: 'Mira of the Vale', text: 'Packaging, presentation, and polish—truly professional and magical.' },
]
export default function Testimonials(){
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">Testimonials</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {quotes.map((q,i)=>(
          <div key={i} className="card p-5">
            <p className="italic">“{q.text}”</p>
            <div className="mt-3 font-semibold">— {q.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}