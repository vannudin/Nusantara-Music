import { Search, Bell, User, Menu } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/5 bg-black/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3">
          <button className="md:hidden text-zinc-400 hover:text-white transition-colors">
            <Menu className="h-6 w-6" />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20">
              <span className="font-bold text-black">N</span>
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-white hidden sm:block">
              Nusantara
            </span>
          </Link>
        </div>
        
        <div className="mx-auto hidden max-w-md flex-1 md:block px-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 group-focus-within:text-emerald-500 transition-colors" />
            <input
              type="text"
              placeholder="Cari lagu, artis, atau album..."
              className="h-10 w-full rounded-full border border-white/10 bg-zinc-900/50 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <button className="md:hidden text-zinc-400 hover:text-white transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <button className="text-zinc-400 hover:text-white transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-emerald-500 border border-black"></span>
          </button>
          <button className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/50 p-1 pr-3 hover:bg-zinc-800 transition-colors">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-white hidden sm:block">Masuk</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
