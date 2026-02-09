'use client';
import { CoffeeProduct } from '@/data/products';
import { motion } from 'framer-motion';
import { Star, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
  product: CoffeeProduct;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-coffee-bg-secondary/50 backdrop-blur-sm border border-coffee-border rounded-2xl overflow-hidden hover:border-coffee-accent/50 transition-colors duration-300"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-bg-secondary to-transparent opacity-60" />

        {/* Quick Add Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => alert(`Added ${product.name} to cart!`)}
          className="absolute bottom-4 right-4 p-3 bg-coffee-accent text-white rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-coffee-accent/80"
        >
          <ShoppingBag size={20} />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1 text-coffee-gold">
            <Star size={14} fill="currentColor" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-lg font-bold text-coffee-text-primary">{product.price}</span>
        </div>

        <h3 className="text-2xl font-serif font-bold text-coffee-text-primary mb-2 group-hover:text-coffee-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-coffee-text-secondary text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Features Tags */}
        <div className="flex flex-wrap gap-2">
          {product.features.slice(0, 2).map((feature, i) => (
            <span key={i} className="px-2 py-1 text-xs rounded-md bg-coffee-bg-primary border border-coffee-border text-coffee-text-secondary">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
