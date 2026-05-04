"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [fillPercent, setFillPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const max = 300;
      const current = Math.min(window.scrollY, max);
      setFillPercent(Math.round((current / max) * 100));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 z-50 flex justify-between items-center px-8 py-6 w-full max-w-7xl left-1/2 -translate-x-1/2 backdrop-blur-md border-b border-[#2A2A2A]/50 relative overflow-hidden"
      style={{ background: 'rgba(15, 15, 15, 0.95)' }}
    >
      {/* Scroll-based water fill */}
      <div
        className="absolute bottom-0 left-0 w-full"
        style={{
          height: `${fillPercent}%`,
          minHeight: '4px',
          background: 'linear-gradient(to top, rgba(0, 229, 255, 0.6), rgba(0, 218, 243, 0.35), rgba(0, 229, 255, 0.2))',
          transition: 'height 0.2s ease-out',
        }}
      />

      {/* Water surface glow */}
      <div
        className="absolute bottom-0 left-0 w-full h-1"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(0, 218, 243, 0.85), transparent)',
          opacity: fillPercent > 0 ? 1 : 0,
          transition: 'opacity 0.2s ease-out',
        }}
      />

      <div className="text-xl font-black text-white font-inter tracking-tight relative z-10">Romjan Portfolio</div>
      <nav className="hidden md:flex gap-8 items-center relative z-10">
        <a className="text-cyanide font-bold border-b-2 border-cyanide pb-1 font-inter transition-colors duration-200" href="#">Home</a>
        <a className="text-white/50 hover:text-white font-inter transition-colors duration-200" href="#">Projects</a>
        <a className="text-white/50 hover:text-white font-inter transition-colors duration-200" href="#about">About me</a>
      </nav>
      <button className="bg-white text-black px-6 py-2 font-bold flex items-center gap-2 hover:bg-cyanide transition-colors duration-300 relative z-10">
        <span className="material-symbols-outlined text-[18px]">mail</span>
        Contact me
      </button>
    </motion.header>
  );
};

export default Navbar;

    
