import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="hidden w-64 flex-col gap-6 border-r border-white/10 bg-black p-6 md:flex h-[calc(100vh-4rem-5rem)] overflow-y-auto">
      <div className="flex flex-col gap-4">
        <Link href="/" className="flex items-center gap-4 text-sm font-medium text-white hover:text-emerald-500 transition-colors">
          <Home className="h-5 w-5" /> Beranda
        </Link>
        <Link href="#" className="flex items-center gap-4 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
          <Search className="h-5 w-5" /> Eksplorasi
        </Link>
        <Link href="#" className="flex items-center gap-4 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
          <Library className="h-5 w-5" /> Koleksi Kamu
        </Link>
      </div>

      <div className="flex flex-col gap-4 mt-4">
        <button className="flex items-center gap-4 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
          <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-zinc-300 text-black">
            <PlusSquare className="h-4 w-4" />
          </div>
          Buat Playlist
        </button>
        <button className="flex items-center gap-4 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
          <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-gradient-to-br from-indigo-500 to-purple-400 text-white">
            <Heart className="h-4 w-4" />
          </div>
          Lagu yang Disukai
        </button>
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <h3 className="mb-4 text-xs font-semibold tracking-wider text-zinc-400 uppercase">Playlist Populer</h3>
        <div className="flex flex-col gap-3">
          {['Indo Pop Hits', 'Senja di Jakarta', 'Koplo Asik', 'Indie Lokal', 'Lagu Galau 2024'].map((playlist) => (
            <Link key={playlist} href="#" className="text-sm text-zinc-400 hover:text-white transition-colors truncate">
              {playlist}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
