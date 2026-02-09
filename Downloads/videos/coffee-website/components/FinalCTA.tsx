'use client';
import { motion } from 'framer-motion';

export default function FinalCTA() {
  return (
    <section className="py-32 bg-coffee-bg-primary relative overflow-hidden flex items-center justify-center">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-coffee-accent/5 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-coffee-text-primary mb-8">
          Elevate Your Morning Ritual
        </h2>
        <p className="text-xl text-coffee-text-secondary mb-12 max-w-2xl mx-auto">
          Join thousands of coffee enthusiasts who have discovered the difference of artisan roasting.
        </p>

        <form className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-4 bg-white/5 border border-coffee-border rounded-full text-coffee-text-primary placeholder:text-coffee-text-secondary/50 focus:outline-none focus:border-coffee-accent transition-colors w-full backdrop-blur-sm"
          />
          <button className="px-8 py-4 bg-coffee-accent hover:bg-coffee-accent/90 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-coffee-accent/20 whitespace-nowrap">
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
}
