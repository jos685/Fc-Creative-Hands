import type { Metadata } from 'next';
import { motion } from 'framer-motion';
import TableComponent from '@/components/public/TableComponent';
import { leagueTable } from '@/data';
import { Trophy, TrendingUp, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'League Table — Creative Hands FC',
  description: 'FKF National Division Two Eastern Zone standings for Season 2025/26. Creative Hands FC in Group A.',
};

export default function TablePage() {
  const creativehands = leagueTable.find((t) => t.isHighlighted)!;

  return (
    <main className="min-h-screen bg-gray-900 pt-20">
      {/* Header */}
      <section className="relative py-20 overflow-hidden bg-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,197,94,0.12),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
            FKF Div. Two — Eastern Zone · 2025/26
          </p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
            League Table
          </h1>
          <p className="text-gray-400 max-w-xl">
            Group A standings — FKF National Division Two, Eastern Zone. Creative Hands FC pushing for the top.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats highlight */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            {
              icon: Trophy,
              label: 'League Position',
              value: `${creativehands.position}rd`,
              color: 'text-green-400',
              bg: 'bg-green-500/10 border-green-500/20',
            },
            {
              icon: TrendingUp,
              label: 'Points',
              value: `${creativehands.points}`,
              color: 'text-white',
              bg: 'bg-white/5 border-white/10',
            },
            {
              icon: Shield,
              label: 'Goal Difference',
              value: `+${creativehands.goalDifference}`,
              color: 'text-green-400',
              bg: 'bg-green-500/10 border-green-500/20',
            },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div
              key={label}
              className={`flex items-center gap-4 px-6 py-5 rounded-2xl border ${bg}`}
            >
              <div className="p-2.5 rounded-xl bg-green-500/10">
                <Icon size={20} className="text-green-400" />
              </div>
              <div>
                <p className={`text-2xl font-black ${color}`}>{value}</p>
                <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <TableComponent teams={leagueTable} />

        {/* Legend */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Creative Hands FC (Highlighted)
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-black font-black text-xs">W</span>
            Win
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-yellow-500 flex items-center justify-center text-black font-black text-xs">D</span>
            Draw
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white font-black text-xs">L</span>
            Loss
          </div>
        </div>
      </div>
    </main>
  );
}
