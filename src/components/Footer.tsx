export default function Footer() {
  return (
    <footer className="mt-16 border-t border-mulberry/10">
      <div className="max-w-7xl mx-auto px-4 py-8 text-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <p className="opacity-80">© {new Date().getFullYear()} MystiMart — Crafted with curiosity</p>
        <nav className="flex gap-4 opacity-80">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Instagram</a>
        </nav>
      </div>
    </footer>
  )
}