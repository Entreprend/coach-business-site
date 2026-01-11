import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-slate-900 tracking-tight">
          COACH<span className="text-blue-600">.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Accueil</Link>
          <Link href="/blog" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Blog</Link>
         <a href="#contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold">
  Réserver un appel
</a>
        </div>

        {/* Mobile Menu Icon (Simple version) */}
        <div className="md:hidden flex items-center">
           <Link href="/blog" className="text-sm font-semibold text-blue-600 mr-4">Blog</Link>
           <Link href="/#contact" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-full">Contact</Link>
        </div>
      </div>
    </nav>
  );
}