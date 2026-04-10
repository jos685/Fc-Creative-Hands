'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import type { Player } from '@/types';

interface PlayerCardProps {
  player: Player;
  index?: number;
}

export default function PlayerCard({ player, index = 0 }: PlayerCardProps) {
  if (player.isCoach) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        className="group relative overflow-hidden bg-white/5 hover:bg-white/8 border border-white/10 hover:border-green-500/30 rounded-2xl transition-all duration-300"
      >
        {/* Full photo */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={player.photo}
            alt={player.name}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 bg-green-500/90 backdrop-blur-sm rounded-full text-black text-xs font-black uppercase tracking-wide">
              {player.position}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-white font-bold text-base leading-tight">{player.name}</h3>
          <p className="text-gray-500 text-xs mt-1">{player.nationality}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative overflow-hidden bg-white/5 hover:bg-white/8 border border-white/10 hover:border-green-500/30 rounded-2xl transition-all duration-300 cursor-pointer"
    >
      {/* Player image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={player.photo}
          alt={player.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* New signing badge */}
        {player.isNew && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-500 rounded-full text-black text-xs font-black">
              <Sparkles size={10} />
              NEW
            </span>
          </div>
        )}

        {/* Jersey number */}
        <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-green-500 flex items-center justify-center">
          <span className="text-black font-black text-sm">{player.jerseyNumber}</span>
        </div>

        {/* Position badge */}
        <div className="absolute bottom-3 left-3">
          <span className="inline-block px-2.5 py-1 bg-black/70 backdrop-blur-sm rounded-full text-green-400 text-xs font-bold uppercase tracking-wide">
            {player.position}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-white font-bold text-base leading-tight mb-1">{player.name}</h3>
        <p className="text-gray-500 text-xs mb-3">{player.nationality} · Age {player.age}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5">
          <div className="text-center">
            <p className="text-xl font-black text-white">{player.goals ?? 0}</p>
            <p className="text-xs text-gray-500">Goals</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-black text-white">{player.assists ?? 0}</p>
            <p className="text-xs text-gray-500">Assists</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
