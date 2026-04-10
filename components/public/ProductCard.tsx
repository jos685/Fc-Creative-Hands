'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShoppingCart, Star } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (product.isSoldOut) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-white/5 hover:bg-white/8 border border-white/10 hover:border-green-500/20 rounded-2xl overflow-hidden transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-green-900/20 to-black">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.isNew && (
            <span className="px-2.5 py-1 bg-green-500 text-black text-xs font-black rounded-full">
              NEW
            </span>
          )}
          {product.isSoldOut && (
            <span className="px-2.5 py-1 bg-gray-600 text-white text-xs font-bold rounded-full">
              SOLD OUT
            </span>
          )}
        </div>

        {/* Category */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-black/70 backdrop-blur-sm text-gray-300 text-xs rounded-full capitalize">
            {product.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-bold text-sm leading-tight">{product.name}</h3>
          <div className="flex items-center gap-0.5 shrink-0">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className="text-green-400 fill-green-400" />
            ))}
          </div>
        </div>

        <p className="text-gray-500 text-xs mb-3 leading-relaxed">{product.description}</p>

        {/* Sizes */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-all ${
                  selectedSize === size
                    ? 'bg-green-500 border-green-500 text-black'
                    : 'bg-transparent border-white/15 text-gray-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-white">
            KES {product.price.toLocaleString()}
          </span>
          <button
            onClick={handleAdd}
            disabled={product.isSoldOut}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              product.isSoldOut
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : added
                ? 'bg-green-400 text-black scale-95'
                : 'bg-green-500 hover:bg-green-400 text-black hover:scale-105 active:scale-95'
            }`}
          >
            <ShoppingCart size={14} />
            {added ? 'Added!' : product.isSoldOut ? 'Sold Out' : 'Add'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
