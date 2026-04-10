'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Truck, RotateCcw, Shield } from 'lucide-react';
import ProductCard from '@/components/public/ProductCard';
import { products } from '@/data';
import type { Product } from '@/types';

type Category = 'all' | Product['category'];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories: { value: Category; label: string }[] = [
    { value: 'all', label: 'All Items' },
    { value: 'jersey', label: 'Jerseys' },
    { value: 'kit', label: 'Kits' },
    { value: 'cap', label: 'Caps' },
    { value: 'accessories', label: 'Accessories' },
  ];

  const filtered = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-gray-900 pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden bg-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.08),transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">
                Official Merchandise
              </p>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
                Club Shop
              </h1>
              <p className="text-gray-400 max-w-lg">
                Wear your passion. From match-day kits to everyday streetwear — show the world you&apos;re Creative Hands.
              </p>
            </div>
            <div className="relative w-full md:w-64 h-48 rounded-2xl overflow-hidden shrink-0">
              <Image src="/images/game.jpg" alt="Shop" fill sizes="(max-width: 768px) 100vw, 256px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gray-800/50" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="px-3 py-1.5 bg-green-500 rounded-full text-black font-black text-xs w-fit">
                  NEW 2025/26 KIT AVAILABLE
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <div className="bg-green-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {[
              { icon: Truck, text: 'Free shipping on orders over $75' },
              { icon: RotateCcw, text: '30-day returns' },
              { icon: Shield, text: 'Secure checkout' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-black text-sm font-semibold">
                <Icon size={16} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category filter */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === value
                  ? 'bg-green-500 text-black'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Product count */}
        <p className="text-gray-500 text-sm mb-6">
          {filtered.length} item{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Cart CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center py-12 px-6 bg-gradient-to-r from-green-900/30 to-green-600/10 border border-green-500/20 rounded-3xl"
        >
          <ShoppingBag size={40} className="text-green-400 mx-auto mb-4" />
          <h3 className="text-2xl font-black text-white mb-2">
            Custom Orders Available
          </h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Want personalised jerseys with your name and number? Contact us for bulk orders or custom prints.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full transition-all hover:scale-105"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </main>
  );
}
