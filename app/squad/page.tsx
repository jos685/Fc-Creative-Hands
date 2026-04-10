import type { Metadata } from 'next';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import PlayerCard from '@/components/public/PlayerCard';
import { players } from '@/data';

export const metadata: Metadata = {
  title: 'Squad — Creative Hands FC',
  description: 'Meet the Creative Hands FC squad — players, coaches and staff for Season 2025/26.',
};

const positions = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];

export default function SquadPage() {
  const fieldPlayers = players.filter((p) => !p.isCoach && !p.isNew);
  const newSignings = players.filter((p) => p.isNew && !p.isCoach);
  const coaches = players.filter((p) => p.isCoach);

  return (
    <main className="min-h-screen bg-gray-900 pt-20">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/players.jpg')" }} />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
            Season 2025/26
          </p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
            The Squad
          </h1>
          <p className="text-gray-400 max-w-xl text-lg">
            Passionate. United. Creative. Meet the players who carry the badge with pride.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* New Signings */}
        {newSignings.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-green-400" />
                <h2 className="text-xl font-black text-white uppercase tracking-widest">
                  New Signings
                </h2>
              </div>
              <div className="flex-1 h-px bg-green-500/30" />
              <span className="text-green-400 text-sm font-bold">
                {newSignings.length} new arrival{newSignings.length !== 1 ? 's' : ''}
              </span>
            </div>
            {/* Wider cards for new signings to show off the photos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {newSignings.map((player, i) => (
                <PlayerCard key={player.id} player={player} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Players by position */}
        {positions.map((position) => {
          const positionPlayers = fieldPlayers.filter((p) => p.position === position);
          if (positionPlayers.length === 0) return null;

          return (
            <section key={position} className="mb-14">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-xl font-black text-white uppercase tracking-widest">
                  {position}s
                </h2>
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-gray-500 text-sm font-bold">
                  {positionPlayers.length} player{positionPlayers.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {positionPlayers.map((player, i) => (
                  <PlayerCard key={player.id} player={player} index={i} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Coaching Staff */}
        <section className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xl font-black text-white uppercase tracking-widest">
              Coaching Staff
            </h2>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          {/* Larger grid — coach photos deserve full cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-2xl">
            {coaches.map((coach, i) => (
              <PlayerCard key={coach.id} player={coach} index={i} />
            ))}
          </div>
        </section>

        {/* Team photo CTA */}
        <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 mt-8">
          <Image
            src="/images/celebration.jpg"
            alt="Creative Hands FC Team"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-2">
                One Team. One Dream.
              </p>
              <h3 className="text-3xl md:text-4xl font-black text-white leading-tight">
                Creative Hands —<br />Built Together
              </h3>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
