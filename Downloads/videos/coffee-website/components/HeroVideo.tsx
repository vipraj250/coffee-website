'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented:", error);
      });
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover transition-opacity duration-1000"
          poster="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1920"
          onError={(e) => {
            console.error("Video failed to load", e);
            e.currentTarget.style.display = 'none';
          }}
        >
          {/* Local hero video provided by user */}
          <source src="/hero-desktop.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/60 via-transparent to-coffee-bg-primary" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-coffee-text-primary font-serif text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight mb-6 drop-shadow-lg">
            Artisan <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-coffee-text-primary to-coffee-text-secondary">
              Experience
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-coffee-text-secondary text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light"
        >
          Discover the finest ethically sourced beans, masterfully roasted for the perfect cup.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <button
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-coffee-accent/90 hover:bg-coffee-accent text-white rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(79,156,143,0.5)] overflow-hidden"
          >
            <span className="relative z-10">Explore Our Coffee</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-coffee-text-secondary/0 via-coffee-text-secondary/50 to-coffee-text-secondary/0" />
      </motion.div>
    </section>
  );
}
