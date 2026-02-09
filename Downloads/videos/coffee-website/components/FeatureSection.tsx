'use client';
import { features } from '@/data/products';
import { motion } from 'framer-motion';
import Image from 'next/image';
// Local utility for class names


// Since I don't have lib/utils yet, I'll inline the class logic or create a small helper function if needed.
// Actually, I asked to install clsx and tailwind-merge. I should create lib/utils.ts or just inline.
// I'll inline for now to avoid extra file creation steps, or simple string interpolation.

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function FeatureSection() {
  return (
    <section className="py-24 bg-coffee-bg-secondary relative">
      <div className="max-w-7xl mx-auto px-4">
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className={cn(
              "flex flex-col md:flex-row items-center gap-12 md:gap-24 mb-24 last:mb-0",
              feature.position === 'right' ? "md:flex-row-reverse" : ""
            )}
          >
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: feature.position === 'left' ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex-1 w-full relative group"
            >
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border border-white/10 rounded-lg pointer-events-none" />
              </div>
              {/* Decorative Element */}
              <div className={cn(
                "absolute -z-10 w-full h-full border border-coffee-accent/20 rounded-lg top-4 transition-transform duration-500",
                feature.position === 'left' ? "left-4 group-hover:translate-x-2 group-hover:translate-y-2" : "right-4 group-hover:-translate-x-2 group-hover:translate-y-2"
              )} />
            </motion.div>

            {/* Text Side */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 text-center md:text-left"
            >
              <h3 className="text-coffee-accent font-medium tracking-widest text-sm mb-2 uppercase">
                {feature.id}
              </h3>
              <h2 className="text-3xl md:text-5xl font-serif text-coffee-text-primary mb-6">
                {feature.title}
              </h2>
              <div className="w-16 h-[1px] bg-coffee-border mb-8 mx-auto md:mx-0" />
              <p className="text-coffee-text-secondary text-lg leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
