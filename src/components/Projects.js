"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import Image from 'next/image';

const SpotlightCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(47, 217, 244, 0.15), transparent 80%)`;
  const borderBackground = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(47, 217, 244, 0.4), transparent 80%)`;
  
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden group ${className}`}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background
        }}
      />
      
      {/* Border Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: borderBackground,
          maskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          WebkitMaskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px'
        }}
      />
      
      {children}
    </div>
  );
};

const Projects = () => {
  return (
    <section className="py-24 border-b border-[#2A2A2A]">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
        <h2 className="serif-display text-[80px] text-white">Work.</h2>
        <p className="mono-ui text-white/40 max-w-xs text-right text-xs">002 — SELECTED CASE STUDIES IN MINIMALISM AND PERFORMANCE</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Large Project */}
        <div className="md:col-span-8">
          <SpotlightCard className="bg-surface-container border-thin border-[#2A2A2A]">
            <div className="relative w-full h-[500px] overflow-hidden">
              <Image 
                alt="Project One" 
                className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0" 
                src="https://i.ibb.co.com/zhgGZvTW/image.png" 
                fill
              />
            </div>
            <div className="absolute bottom-0 left-0 p-12 bg-gradient-to-t from-black/80 to-transparent w-full">
              <div className="mono-ui text-cyanide mb-2 text-sm">FULL-STACK ARCHITECTURE</div>
              <h3 className="serif-display text-5xl text-white">Neural Interface Hub</h3>
            </div>
          </SpotlightCard>
        </div>
        
        {/* Small Projects */}
        <div className="md:col-span-4 flex flex-col gap-8">
          <SpotlightCard className="bg-surface-container border-thin border-[#2A2A2A] h-full p-8 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-cyanide text-4xl mb-6">grid_view</span>
              <h3 className="serif-display text-4xl text-white mb-4">Void UI Kit</h3>
              <p className="text-white/50 mono-ui text-xs">A radical design system built for monochromatic high-contrast environments.</p>
            </div>
            <div className="mt-8">
              <a className="mono-ui text-cyanide text-sm flex items-center gap-2 group-hover:gap-4 transition-all" href="#">
                VIEW SYSTEM <span className="material-symbols-outlined">arrow_right_alt</span>
              </a>
            </div>
          </SpotlightCard>
          
          <SpotlightCard className="bg-surface-container border-thin border-[#2A2A2A] h-full p-8 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-cyanide text-4xl mb-6">token</span>
              <h3 className="serif-display text-4xl text-white mb-4">Eth-Core</h3>
              <p className="text-white/50 mono-ui text-xs">Decentralized finance protocols reimagined for the elite developer.</p>
            </div>
            <div className="mt-8">
              <a className="mono-ui text-cyanide text-sm flex items-center gap-2 group-hover:gap-4 transition-all" href="#">
                VIEW REPO <span className="material-symbols-outlined">arrow_right_alt</span>
              </a>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default Projects;
