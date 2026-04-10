'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Trophy } from 'lucide-react';
import type { Fixture, Result } from '@/types';

interface FixtureCardProps {
  fixture: Fixture;
  index?: number;
}

interface ResultCardProps {
  result: Result;
  index?: number;
}

export function FixtureCard({ fixture, index = 0 }: FixtureCardProps) {
  const date = new Date(fixture.date);
  const formattedDate = date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-white/5 hover:bg-white/8 border border-white/10 hover:border-green-500/30 rounded-2xl p-5 transition-all duration-300"
    >
      {/* Competition badge */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-semibold">
          <Trophy size={10} />
          {fixture.competition}
        </span>
        <span className="text-xs text-gray-500 font-medium">
          {fixture.isHome ? 'HOME' : 'AWAY'}
        </span>
      </div>

      {/* Teams */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="text-center flex-1">
          <p className="text-white font-bold text-sm leading-tight">Creative Hands FC</p>
          <p className="text-green-400 text-xs mt-1">Us</p>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-black text-gray-400">VS</span>
        </div>
        <div className="text-center flex-1">
          <p className="text-white font-bold text-sm leading-tight">{fixture.opponent}</p>
          <p className="text-gray-500 text-xs mt-1">Opponent</p>
        </div>
      </div>

      {/* Match info */}
      <div className="flex flex-col gap-1.5 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Calendar size={12} className="text-green-400" />
          {formattedDate}
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Clock size={12} className="text-green-400" />
          {fixture.time}
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <MapPin size={12} className="text-green-400" />
          {fixture.venue}
        </div>
      </div>
    </motion.div>
  );
}

export function ResultCard({ result, index = 0 }: ResultCardProps) {
  const isWin = result.goalsFor > result.goalsAgainst;
  const isDraw = result.goalsFor === result.goalsAgainst;
  const date = new Date(result.date);
  const formattedDate = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const outcomeColor = isWin
    ? 'text-green-400 bg-green-500/10 border-green-500/20'
    : isDraw
    ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
    : 'text-red-400 bg-red-500/10 border-red-500/20';

  const outcome = isWin ? 'WIN' : isDraw ? 'DRAW' : 'LOSS';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400 text-xs font-semibold">
          <Trophy size={10} />
          {result.competition}
        </span>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black border ${outcomeColor}`}>
          {outcome}
        </span>
      </div>

      {/* Score */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="text-center flex-1">
          <p className="text-white font-bold text-sm">Creative Hands FC</p>
        </div>
        <div className="text-center">
          <div className="flex items-center gap-2">
            <span className={`text-3xl font-black ${isWin ? 'text-green-400' : isDraw ? 'text-yellow-400' : 'text-white'}`}>
              {result.goalsFor}
            </span>
            <span className="text-gray-500 text-xl font-bold">—</span>
            <span className="text-3xl font-black text-white">{result.goalsAgainst}</span>
          </div>
        </div>
        <div className="text-center flex-1">
          <p className="text-white font-bold text-sm">{result.opponent}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
          <Calendar size={12} className="text-gray-500" />
          {formattedDate}
        </div>
        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
          <MapPin size={12} className="text-gray-500" />
          {result.isHome ? 'Home' : 'Away'}
        </div>
      </div>
    </motion.div>
  );
}
