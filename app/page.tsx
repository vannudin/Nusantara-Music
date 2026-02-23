'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Play, MoreHorizontal, Heart, Sparkles, TrendingUp, Music2 } from 'lucide-react';

const trendingTracks = [
  { id: 1, title: 'Sial', artist: 'Mahalini', plays: '124.5M', duration: '4:03', image: 'https://picsum.photos/200/200?random=11' },
  { id: 2, title: 'Komang', artist: 'Raim Laode', plays: '98.2M', duration: '3:42', image: 'https://picsum.photos/200/200?random=12' },
  { id: 3, title: 'Tak Segampang Itu', artist: 'Anggi Marito', plays: '85.1M', duration: '4:15', image: 'https://picsum.photos/200/200?random=13' },
  { id: 4, title: 'Sisa Rasa', artist: 'Mahalini', plays: '76.4M', duration: '4:14', image: 'https://picsum.photos/200/200?random=14' },
  { id: 5, title: 'Hati-Hati di Jalan', artist: 'Tulus', plays: '150.2M', duration: '4:02', image: 'https://picsum.photos/200/200?random=15' },
];

const featuredArtists = [
  { name: 'Tulus', image: 'https://picsum.photos/300/300?random=21' },
  { name: 'Mahalini', image: 'https://picsum.photos/300/300?random=22' },
  { name: 'Tiara Andini', image: 'https://picsum.photos/300/300?random=23' },
  { name: 'Nadin Amizah', image: 'https://picsum.photos/300/300?random=24' },
  { name: 'Hindia', image: 'https://picsum.photos/300/300?random=25' },
  { name: 'Pamungkas', image: 'https://picsum.photos/300/300?random=26' },
];

const genres = [
  { name: 'Pop Indo', color: 'from-blue-600 to-indigo-800' },
  { name: 'Dangdut Koplo', color: 'from-orange-500 to-red-700' },
  { name: 'Indie Lokal', color: 'from-emerald-500 to-teal-800' },
  { name: 'Hip Hop Indo', color: 'from-purple-600 to-pink-800' },
  { name: 'Acoustic', color: 'from-amber-600 to-orange-800' },
  { name: 'Rock', color: 'from-zinc-600 to-zinc-900' },
];

export default function Home() {
  return (
    <div className="p-4 md:p-8 space-y-10 md:space-y-16 max-w-7xl mx-auto">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-emerald-900 via-zinc-900 to-black p-6 md:p-12 border border-white/5 shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1200/400?random=30')] opacity-10 mix-blend-overlay bg-cover bg-center" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-emerald-500/20 blur-3xl rounded-full" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
              <Sparkles className="h-3 w-3" /> Rilis Baru
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white mb-4 md:mb-6 leading-tight">
            Suara Nusantara, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
              Satu Genggaman.
            </span>
          </h1>
          <p className="text-zinc-300 text-base md:text-lg mb-8 max-w-xl leading-relaxed">
            Temukan jutaan lagu dari musisi lokal terbaik Indonesia. Dari Pop, Indie, hingga Dangdut Koplo, semua ada di sini.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4">
            <button className="w-full sm:w-auto rounded-full bg-emerald-500 px-8 py-3.5 font-semibold text-black hover:bg-emerald-400 hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
              <Play className="h-5 w-5 fill-current" /> Mulai Dengarkan
            </button>
            <button className="w-full sm:w-auto rounded-full border border-white/20 bg-white/5 px-8 py-3.5 font-semibold text-white hover:bg-white/10 transition-all backdrop-blur-md">
              Jelajahi
            </button>
          </div>
        </div>
      </motion.section>

      {/* Trending Tracks */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-emerald-500" />
            <h2 className="font-display text-xl md:text-2xl font-bold text-white">Lagu Teratas Indonesia</h2>
          </div>
          <button className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors">Lihat Semua</button>
        </div>
        <div className="flex flex-col gap-1 md:gap-2">
          {trendingTracks.map((track, index) => (
            <motion.div 
              key={track.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group flex items-center justify-between rounded-xl p-2 md:p-3 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <span className="w-4 md:w-6 text-center text-zinc-500 font-medium text-sm md:text-base group-hover:hidden">{index + 1}</span>
                <button className="hidden w-4 md:w-6 text-center text-emerald-500 group-hover:block">
                  <Play className="h-4 w-4 fill-current mx-auto" />
                </button>
                <div className="relative h-10 w-10 md:h-12 md:w-12 overflow-hidden rounded-md shadow-sm">
                  <Image src={track.image} alt={track.title} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-medium text-white text-sm md:text-base group-hover:text-emerald-400 transition-colors line-clamp-1">{track.title}</h4>
                  <p className="text-xs md:text-sm text-zinc-400 hover:underline line-clamp-1">{track.artist}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 md:gap-8">
                <span className="text-sm text-zinc-400 hidden lg:block w-20 text-right">{track.plays}</span>
                <button className="text-zinc-400 hover:text-emerald-500 md:opacity-0 group-hover:opacity-100 transition-all">
                  <Heart className="h-4 w-4 md:h-5 md:w-5" />
                </button>
                <span className="text-sm text-zinc-400 w-10 md:w-12 text-right hidden sm:block">{track.duration}</span>
                <button className="text-zinc-400 hover:text-white md:opacity-0 group-hover:opacity-100 transition-all">
                  <MoreHorizontal className="h-4 w-4 md:h-5 md:w-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Artists */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Music2 className="h-6 w-6 text-emerald-500" />
            <h2 className="font-display text-xl md:text-2xl font-bold text-white">Artis Pilihan</h2>
          </div>
          <button className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors">Lihat Semua</button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-6">
          {featuredArtists.map((artist, index) => (
            <motion.div 
              key={artist.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-2 md:gap-3 group cursor-pointer"
            >
              <div className="relative w-full aspect-square overflow-hidden rounded-full shadow-lg group-hover:shadow-emerald-500/20 transition-all duration-300">
                <Image src={artist.image} alt={artist.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <button className="absolute inset-0 m-auto opacity-0 group-hover:opacity-100 h-10 w-10 md:h-12 md:w-12 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-xl transition-all duration-300 hover:scale-110">
                  <Play className="h-5 w-5 md:h-6 md:w-6 fill-current ml-1" />
                </button>
              </div>
              <span className="font-medium text-white text-xs md:text-sm text-center group-hover:text-emerald-400 transition-colors line-clamp-1">{artist.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Genres */}
      <section>
        <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-6">Jelajahi Genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {genres.map((genre, index) => (
            <motion.div
              key={genre.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${genre.color} p-4 md:p-5 h-24 md:h-32 cursor-pointer group hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >
              <h3 className="font-display text-sm md:text-lg font-bold text-white z-10 relative">{genre.name}</h3>
              <div className="absolute -bottom-4 -right-4 h-16 w-16 md:h-24 md:w-24 rotate-12 bg-white/20 blur-2xl group-hover:blur-xl transition-all" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
