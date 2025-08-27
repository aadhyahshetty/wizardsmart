const faqs = [
  { q: 'Do you ship internationally?', a: 'Yes, our owls deliver worldwide. Duties may apply.' },
  { q: 'What payment methods do you accept?', a: 'All major credit cards; gateway via Stripe/Razorpay (demo in this build).' },
  { q: 'Can I return a wand?', a: 'Unused wands can be returned within 14 days in original packaging.' },
  { q: 'How do I access the Secret Chamber?', a: 'Answer the riddle correctly on the Secret page.' },
]
export default function FAQ(){
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">FAQ</h1>
      <div className="grid gap-4">
        {faqs.map((f,i)=>(
          <details key={i} className="card p-4">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="mt-2 opacity-80">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}