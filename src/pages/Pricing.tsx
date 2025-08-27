export default function Pricing(){
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">Pricing</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {name:'Apprentice', price: '$9/mo', perks:['Newsletter','5% off select items']},
          {name:'Adept', price: '$19/mo', perks:['Priority drops','10% off all items']},
          {name:'Archmage', price: '$49/mo', perks:['Exclusive chamber','20% off','Beta access']},
        ].map((t)=>(
          <div key={t.name} className="card p-6">
            <h3 className="text-2xl font-semibold mb-2">{t.name}</h3>
            <div className="text-3xl mb-4">{t.price}</div>
            <ul className="list-disc pl-5 mb-4">
              {t.perks.map(p=><li key={p}>{p}</li>)}
            </ul>
            <button className="btn btn-primary w-full">Choose</button>
          </div>
        ))}
      </div>
    </div>
  )
}