import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Users, Heart, Target, Zap, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — Creative Hands FC',
  description: 'Learn the story of Creative Hands FC — a community football club born from passion and built by unity.',
};

const values = [
  {
    icon: Heart,
    title: 'Passion',
    description: 'Every player who wears the green jersey brings their whole heart to every match. Football is life.',
  },
  {
    icon: Users,
    title: 'Unity',
    description: 'We are more than a football club. We are a family, a community, a movement built on togetherness.',
  },
  {
    icon: Target,
    title: 'Purpose',
    description: 'We play with purpose — to inspire youth, build character, and represent our community with pride.',
  },
  {
    icon: Zap,
    title: 'Excellence',
    description: 'From training to match day, we strive for the highest standards in everything we do.',
  },
];

const milestones = [
  { year: 'The Start', event: 'Six friends with a ball, a pitch, and a burning dream start meeting regularly to play and train together.' },
  { year: 'Going Official', event: 'Creative Hands registers as an official football team and enters their first local competition — finishing with heads held high.' },
  { year: 'First Trophy', event: 'Claimed our first silverware in a local knockout cup. The celebrations lasted longer than the match.' },
  { year: 'Growing Up', event: 'Squad expanded, training became structured, and the club started attracting serious talent from the community.' },
  { year: 'Top Flight', event: 'Earned promotion to FKF National Division Two, Eastern Zone — a milestone that validated years of sacrifice, sweat, and belief.' },
  { year: 'Now', event: 'Competing in FKF Division Two Eastern Zone (Group A) and inspiring a new generation through our youth programme.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-900 pt-20">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/freekick.jpg')" }} />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
            Creative Hands FC · Nairobi, Kenya
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.9] mb-6">
            OUR<br />
            <span className="text-green-400">STORY</span>
          </h1>
          <p className="text-gray-300 text-xl max-w-xl leading-relaxed">
            From six passionate friends to an FKF Division Two club. Built from Passion, Driven by Unity.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
                Where It All Began
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
                A Brotherhood Built<br />on the Beautiful Game
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Creative Hands Football Team was born from a simple love for football and an even deeper love for community. A group of six close friends — passionate, determined, and hungry — came together with one shared vision: to play the game the right way, with flair, discipline, and heart.
                </p>
                <p>
                  The name says it all. &quot;Creative Hands&quot; represents the way we play — inventive, expressive, never predictable. We don&apos;t just kick a ball; we craft moments, build connections, and tell stories through the game we love.
                </p>
                <p>
                  What started as informal kickabouts between friends has grown into a proud, organised football team with a dedicated fanbase, competitive results, and a growing presence in the community. Every match we play is a testament to how far belief and brotherhood can take you.
                </p>
                <p className="text-white font-semibold">
                  Creative Hands FC — Built from Passion, Driven by Unity.
                </p>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-3 mt-8">
                {[
                  { label: 'Founded by', value: '6 Friends' },
                  { label: 'Home Colours', value: 'Green & White' },
                  { label: 'Home Ground', value: 'Ruben Stadium, Nairobi' },
                  { label: 'Playing Style', value: 'Creative, Fast, Direct' },
                ].map(({ label, value }) => (
                  <div key={label} className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</p>
                    <p className="text-white font-bold text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden">
                <Image src="/images/celebration.jpg" alt="Team celebration" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-white font-black text-lg leading-tight">
                    &ldquo;Six friends. One dream. A team for life.&rdquo;
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden border-4 border-gray-800">
                <Image src="/images/logo.jpg" alt="Creative Hands FC Crest" fill sizes="128px" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
              What Drives Us
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-white">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className="p-6 bg-white/5 border border-white/10 hover:border-green-500/30 rounded-2xl transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                  <Icon size={22} className="text-green-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
              Our Journey
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-white">Club Milestones</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10 md:left-1/2" />
            <div className="space-y-8">
              {milestones.map(({ year, event }, i) => (
                <div
                  key={year}
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-green-500 ring-4 ring-black z-10 mt-1" />
                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <span className="text-green-400 font-black text-xl">{year}</span>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-4">
              {/* Main fans shot — spans full first row */}
              <div className="relative col-span-2 h-56 rounded-2xl overflow-hidden">
                <Image
                  src="/images/fans.jpg"
                  alt="Creative Hands FC fans"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <span className="text-white font-bold text-sm">The 12th Man</span>
                </div>
              </div>
              {/* Second fan photo */}
              <div className="relative h-44 rounded-2xl overflow-hidden">
                <Image
                  src="/images/fan2.jpg"
                  alt="Creative Hands FC supporters"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              {/* Match action */}
              <div className="relative h-44 rounded-2xl overflow-hidden">
                <Image
                  src="/images/celebration.jpg"
                  alt="Team celebration with fans"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
                Beyond the Pitch
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
                Community is Our<br />Greatest Trophy
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Our fans are not spectators — they are the engine behind everything we do. From the loudest voices in the stand to the families who travel to every away game, the Creative Hands faithful are the heartbeat of this club.
                </p>
                <p>
                  We run free football camps for young people, support local schools, and host community events that bring people together through the beautiful game. Every child who wears the green grows up knowing they belong to something bigger.
                </p>
                <p>
                  When you support Creative Hands, you are not just following a team — you are part of a movement.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: '200+', label: 'Youth Players' },
                  { value: '15+', label: 'Community Events' },
                  { value: '6', label: 'Partner Schools' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-2xl font-black text-green-400">{value}</p>
                    <p className="text-xs text-gray-500 mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-green-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-black mb-4">
            Be Part of the Story
          </h2>
          <p className="text-black/70 text-lg mb-8">
            Join us, support us, or just come watch. Every fan makes us stronger.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 px-7 py-3.5 bg-black text-white font-bold rounded-full hover:bg-black/80 transition-all hover:scale-105"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
            <Link
              href="/shop"
              className="flex items-center gap-2 px-7 py-3.5 bg-transparent border-2 border-black text-black font-bold rounded-full hover:bg-black/10 transition-all hover:scale-105"
            >
              Shop the Kit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
