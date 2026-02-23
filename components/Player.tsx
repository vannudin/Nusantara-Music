'use client';

import { Play, SkipBack, SkipForward, Volume2, Repeat, Shuffle, Mic2, MonitorSpeaker, Heart } from 'lucide-react';
import Image from 'next/image';

export default function Player() {
  return (
    <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50 flex h-16 md:h-20 items-center justify-between border-t border-white/10 bg-black/95 px-2 md:px-4 backdrop-blur-xl">
      <div className="flex w-full md:w-1/3 items-center justify-between md:justify-start gap-3 md:gap-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 md:h-14 md:w-14 overflow-hidden rounded-md shadow-md">
            <Image
              src="https://picsum.photos/200/200?random=1"
              alt="Now playing"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <h4 className="text-sm font-medium text-white hover:underline cursor-pointer line-clamp-1">Sial</h4>
            <p className="text-xs text-zinc-400 hover:underline cursor-pointer line-clamp-1">Mahalini</p>
          </div>
        </div>
        <div className="flex items-center gap-3 md:hidden">
          <button className="text-zinc-400 hover:text-white"><Heart className="h-5 w-5" /></button>
          <button className="text-white"><Play className="h-5 w-5 fill-current" /></button>
        </div>
      </div>

      <div className="hidden md:flex w-1/3 flex-col items-center gap-2">
        <div className="flex items-center gap-4 sm:gap-6">
          <button className="text-zinc-400 hover:text-white"><Shuffle className="h-4 w-4" /></button>
          <button className="text-zinc-400 hover:text-white"><SkipBack className="h-5 w-5 fill-current" /></button>
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black hover:scale-105 transition-transform">
            <Play className="h-4 w-4 fill-current ml-0.5" />
          </button>
          <button className="text-zinc-400 hover:text-white"><SkipForward className="h-5 w-5 fill-current" /></button>
          <button className="text-zinc-400 hover:text-white"><Repeat className="h-4 w-4" /></button>
        </div>
        <div className="flex w-full max-w-md items-center gap-2">
          <span className="text-xs text-zinc-400">1:23</span>
          <div className="h-1 flex-1 rounded-full bg-zinc-800 group relative cursor-pointer">
            <div className="h-full w-1/3 rounded-full bg-white group-hover:bg-emerald-500 transition-colors"></div>
            <div className="absolute top-1/2 left-1/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 group-hover:opacity-100 shadow-md transition-opacity"></div>
          </div>
          <span className="text-xs text-zinc-400">4:05</span>
        </div>
      </div>

      <div className="hidden md:flex w-1/3 items-center justify-end gap-4">
        <button className="text-zinc-400 hover:text-white"><Mic2 className="h-4 w-4" /></button>
        <button className="text-zinc-400 hover:text-white"><MonitorSpeaker className="h-4 w-4" /></button>
        <div className="flex items-center gap-2 group cursor-pointer">
          <button className="text-zinc-400 group-hover:text-white"><Volume2 className="h-4 w-4" /></button>
          <div className="h-1 w-24 rounded-full bg-zinc-800 relative">
            <div className="h-full w-2/3 rounded-full bg-white group-hover:bg-emerald-500 transition-colors"></div>
            <div className="absolute top-1/2 left-2/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 group-hover:opacity-100 shadow-md transition-opacity"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
