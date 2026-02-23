import { Home, Search, Library } from 'lucide-react';
import Link from 'next/link';

export default function MobileNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-white/10 bg-black/95 px-4 backdrop-blur-xl md:hidden pb-safe">
      <Link href="/" className="flex flex-col items-center gap-1 text-emerald-500">
        <Home className="h-5 w-5" />
        <span className="text-[10px] font-medium">Beranda</span>
      </Link>
      <Link href="#" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors">
        <Search className="h-5 w-5" />
        <span className="text-[10px] font-medium">Eksplorasi</span>
      </Link>
      <Link href="#" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors">
        <Library className="h-5 w-5" />
        <span className="text-[10px] font-medium">Koleksi</span>
      </Link>
    </div>
  );
}
