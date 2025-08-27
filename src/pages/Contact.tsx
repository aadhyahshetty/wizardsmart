export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
      {/* Left side - Form */}
      <div className="card p-6">
        <h2 className="font-display text-3xl mb-3">Send us a Raven</h2>
        <form className="grid gap-3">
          <input className="input" placeholder="Your Name" />
          <input className="input" placeholder="Email" />
          <textarea className="input h-32" placeholder="Message" />
          <button className="btn btn-primary w-full md:w-auto" type="button">
            Send
          </button>
        </form>
      </div>

      {/* Right side - Marauder’s Map */}
      <div className="card p-6">
        <h3 className="font-display text-2xl mb-2">Visit</h3>
        <p className="opacity-80">
          Platform 9¾, Between Possibility & Wonder — open daily at twilight.
        </p>

        <div className="mt-4 h-56 rounded-xl border border-mulberry/10 relative overflow-hidden">
          <img
            src="https://i.ebayimg.com/images/g/f3gAAOSweIFjQw-n/s-l1200.jpg"
            alt="Marauder's Map"
            className="h-full w-full object-cover"
          />
          {/* Magical shimmer overlay */}
          <div className="absolute inset-0 shimmer" />
        </div>
      </div>
    </div>
  )
}
