'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { useState, useEffect } from 'react';

const bgImages = [
  '/images/background.jpg',
  '/images/game.jpg',
  '/images/freekick.jpg',
  '/images/players.jpg',
  '/images/celebration.jpg',
];

const SLIDE_INTERVAL = 5000;

export default function HeroSection() {
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % bgImages.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background slideshow */}
      <AnimatePresence>
        <motion.div
          key={currentBg}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${bgImages[currentBg]}')` }}
        />
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gray-900/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-transparent to-gray-900" />
      <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 via-transparent to-transparent" />

      {/* Animated green accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent origin-left"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/40 text-green-400 text-sm font-semibold tracking-widest uppercase mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Season 2025/26 — FKF Division Two, Eastern Zone
        </motion.div>

        {/* Headline — each word slides in */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-4">
          <div className="flex items-center justify-center gap-4 flex-wrap overflow-hidden">
            {['PLAY', 'WITH'].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.18, ease: 'easeOut' }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div className="overflow-hidden">
            <motion.span
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: 'easeOut' }}
              className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-300"
            >
              PASSION
            </motion.span>
          </div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Creative Hands FC — Built from Passion, Driven by Unity. Where every touch tells a story and every match is a moment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/fixtures"
            className="group flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 text-black font-bold text-base rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-500/25"
          >
            Next Match
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/squad"
            className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-base rounded-full border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-sm"
          >
            <Play size={16} />
            Meet the Squad
          </Link>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden max-w-2xl mx-auto"
        >
          {[
            { label: 'League Position', value: '3rd' },
            { label: 'Wins This Season', value: '8' },
            { label: 'Goals Scored', value: '22' },
            { label: 'Points', value: '27' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-gray-900/70 backdrop-blur-sm px-6 py-5 text-center">
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide indicator dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {bgImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentBg(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="transition-all duration-300"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === currentBg
                  ? 'w-6 h-2 bg-green-400'
                  : 'w-2 h-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-green-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
