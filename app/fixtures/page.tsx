'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FixtureCard, ResultCard } from '@/components/public/MatchCard';
import { fixtures, results } from '@/data';
import { Calendar, CheckCircle, Filter } from 'lucide-react';

type Tab = 'fixtures' | 'results';
type Filter = 'all' | 'FKF Div. Two - Eastern Zone';

export default function FixturesPage() {
  const [tab, setTab] = useState<Tab>('fixtures');
  const [filter, setFilter] = useState<Filter>('all');

  const filteredFixtures = filter === 'all'
    ? fixtures
    : fixtures.filter((f) => f.competition === filter);

  const filteredResults = filter === 'all'
    ? results
    : results.filter((r) => r.competition === filter);

  const competitions: Filter[] = ['all', 'FKF Div. Two - Eastern Zone'];

  return (
    <main className="min-h-screen bg-gray-900 pt-20">
      {/* Header */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ backgroundImage: "url('/images/game.jpg')" }}
      >
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/game.jpg')" }} />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
              Season 2025/26
            </p>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
              Fixtures &<br />Results
            </h1>
            <p className="text-gray-400 max-w-xl">
              Track every match — upcoming fixtures, latest results, and full competition schedules.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 bg-white/5 border border-white/10 rounded-2xl p-1.5 w-fit">
          <button
            onClick={() => setTab('fixtures')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === 'fixtures'
                ? 'bg-green-500 text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Calendar size={15} />
            Upcoming
          </button>
          <button
            onClick={() => setTab('results')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === 'results'
                ? 'bg-green-500 text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <CheckCircle size={15} />
            Results
          </button>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 mb-8">
          <Filter size={14} className="text-gray-500" />
          <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider mr-2">
            Filter:
          </span>
          {competitions.map((comp) => (
            <button
              key={comp}
              onClick={() => setFilter(comp)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                filter === comp
                  ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {comp === 'all' ? 'All Competitions' : comp}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === 'fixtures' ? (
          filteredFixtures.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFixtures.map((fixture, i) => (
                <FixtureCard key={fixture.id} fixture={fixture} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              No fixtures found for this competition.
            </div>
          )
        ) : filteredResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResults.map((result, i) => (
              <ResultCard key={result.id} result={result} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            No results found for this competition.
          </div>
        )}
      </div>
    </main>
  );
}
