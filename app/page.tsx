import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, TrendingUp } from 'lucide-react';
import HeroSection from '@/components/public/HeroSection';
import { FixtureCard, ResultCard } from '@/components/public/MatchCard';
import TableComponent from '@/components/public/TableComponent';
import { fixtures, results, leagueTable, sponsors } from '@/data';

export const metadata: Metadata = {
  title: 'Creative Hands FC — Built from Passion, Driven by Unity',
  description:
    'Official website of Creative Hands Football Club. Follow the latest fixtures, results, squad news and more.',
  openGraph: {
    title: 'Creative Hands FC',
    description: 'Built from Passion, Driven by Unity.',
    images: ['/images/background.jpg'],
    type: 'website',
  },
};

export default function HomePage() {
  const nextFixture = fixtures[0];
  const latestResults = results.slice(0, 3);
  const topFive = leagueTable.slice(0, 5);

  return (
    <main>
      <HeroSection />

      {/* Next Match Banner */}
      <section className="bg-green-500 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-black animate-pulse" />
              <span className="text-black font-bold text-sm uppercase tracking-widest">
                Next Match
              </span>
            </div>
            <div className="text-center md:text-left">
              <p className="text-black font-black text-xl">
                Creative Hands FC vs {nextFixture.opponent}
              </p>
              <p className="text-black/70 text-sm">
                {new Date(nextFixture.date).toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })} · {nextFixture.time} · {nextFixture.venue}
              </p>
            </div>
            <Link
              href="/fixtures"
              className="flex items-center gap-2 px-5 py-2.5 bg-black text-white font-bold text-sm rounded-full hover:bg-black/80 transition-colors shrink-0"
            >
              All Fixtures <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Results */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-2">
                Recent Matches
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white">Latest Results</h2>
            </div>
            <Link
              href="/fixtures"
              className="hidden sm:flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-semibold transition-colors"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestResults.map((result, i) => (
              <ResultCard key={result.id} result={result} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Fixtures */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-2">
                Coming Up
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white">Upcoming Fixtures</h2>
            </div>
            <Link
              href="/fixtures"
              className="hidden sm:flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-semibold transition-colors"
            >
              Full Schedule <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fixtures.slice(0, 3).map((fixture, i) => (
              <FixtureCard key={fixture.id} fixture={fixture} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* League Snapshot */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-2">
                Season Standings
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white">
                League Table
              </h2>
            </div>
            <Link
              href="/table"
              className="hidden sm:flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-semibold transition-colors"
            >
              Full Table <ArrowRight size={16} />
            </Link>
          </div>

          {/* Top position callout */}
          <div className="mb-6 flex items-center gap-3 px-5 py-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
            <TrendingUp size={20} className="text-green-400 shrink-0" />
            <p className="text-green-400 font-semibold text-sm">
              Creative Hands FC are <strong>3rd in FKF Division Two — Eastern Zone</strong> with 27 points from 14 games. Keep pushing!
            </p>
          </div>

          <TableComponent teams={topFive} />

          <div className="mt-4 text-center">
            <Link
              href="/table"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-semibold transition-colors"
            >
              View Full Table <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery / Match Photo Strip */}
      <section className="py-0 overflow-hidden">
        <div className="grid grid-cols-3 md:grid-cols-6 h-40 md:h-56">
          {[
            '/images/background.jpg',
            '/images/celebration.jpg',
            '/images/freekick.jpg',
            '/images/game.jpg',
            '/images/players.jpg',
            '/images/player.jpg',
          ].map((src, i) => (
            <div key={i} className="relative overflow-hidden group">
              <Image
                src={src}
                alt={`Gallery ${i + 1}`}
                fill
                sizes="(max-width: 768px) 33vw, 16vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-16 bg-gray-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-xs uppercase tracking-widest font-semibold mb-10">
            Our Partners & Sponsors
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.id}
                href={sponsor.url}
                className="group flex items-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
              >
                <div className="relative w-7 h-7 rounded-full overflow-hidden">
                  <Image src={sponsor.logo} alt={sponsor.name} fill sizes="28px" className="object-cover" />
                </div>
                <span className="text-gray-400 group-hover:text-white text-sm font-semibold transition-colors">
                  {sponsor.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
