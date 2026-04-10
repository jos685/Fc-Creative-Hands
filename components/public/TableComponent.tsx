'use client';

import { motion } from 'framer-motion';
import type { LeagueTeam } from '@/types';

interface TableProps {
  teams: LeagueTeam[];
}

export default function TableComponent({ teams }: TableProps) {
  const formColors: Record<string, string> = {
    W: 'bg-green-500 text-black',
    D: 'bg-yellow-500 text-black',
    L: 'bg-red-500 text-white',
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-white/5 border-b border-white/10">
            <th className="text-left px-4 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider w-8">#</th>
            <th className="text-left px-4 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider">Team</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider">P</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">W</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">D</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">L</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">GF</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">GA</th>
            <th className="text-center px-3 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">GD</th>
            <th className="text-center px-4 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider">Pts</th>
            <th className="text-center px-4 py-3 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Form</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, i) => (
            <motion.tr
              key={team.team}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className={`border-b border-white/5 last:border-0 transition-colors ${
                team.isHighlighted
                  ? 'bg-green-500/10 hover:bg-green-500/15'
                  : 'hover:bg-white/[0.04]'
              }`}
            >
              <td className="px-4 py-3.5">
                <span className={`text-sm font-bold ${
                  team.position <= 3 ? 'text-green-400' : 'text-gray-400'
                }`}>
                  {team.position}
                </span>
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-2">
                  {team.isHighlighted && (
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                  )}
                  <span className={`font-semibold ${team.isHighlighted ? 'text-green-400' : 'text-white'}`}>
                    {team.team}
                  </span>
                </div>
              </td>
              <td className="px-3 py-3.5 text-center text-gray-300">{team.played}</td>
              <td className="px-3 py-3.5 text-center text-gray-300 hidden sm:table-cell">{team.won}</td>
              <td className="px-3 py-3.5 text-center text-gray-300 hidden sm:table-cell">{team.drawn}</td>
              <td className="px-3 py-3.5 text-center text-gray-300 hidden sm:table-cell">{team.lost}</td>
              <td className="px-3 py-3.5 text-center text-gray-300 hidden md:table-cell">{team.goalsFor}</td>
              <td className="px-3 py-3.5 text-center text-gray-300 hidden md:table-cell">{team.goalsAgainst}</td>
              <td className="px-3 py-3.5 text-center hidden sm:table-cell">
                <span className={`text-sm font-semibold ${
                  team.goalDifference > 0 ? 'text-green-400' : team.goalDifference < 0 ? 'text-red-400' : 'text-gray-400'
                }`}>
                  {team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}
                </span>
              </td>
              <td className="px-4 py-3.5 text-center">
                <span className={`text-sm font-black ${team.isHighlighted ? 'text-green-400' : 'text-white'}`}>
                  {team.points}
                </span>
              </td>
              <td className="px-4 py-3.5 hidden lg:table-cell">
                <div className="flex items-center justify-center gap-1">
                  {team.form.map((f, idx) => (
                    <span
                      key={idx}
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black ${formColors[f]}`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
