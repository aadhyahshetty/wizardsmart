const images = [
  'https://i.pinimg.com/736x/84/14/ad/8414ad108abd297d0cea7ec5e808b3be.jpg',
  'https://i.pinimg.com/736x/84/14/ad/8414ad108abd297d0cea7ec5e808b3be.jpg',
  'https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1520975922117-9ce8f2ee47b2?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop',
]

export default function Gallery(){
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-6">Image Gallery</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src,i)=>(
          <div key={i} className="card overflow-hidden">
            <img src={src} className="w-full h-64 object-cover hover:scale-105 transition-transform" />
          </div>
        ))}
      </div>
    </div>
  )
}