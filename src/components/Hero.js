"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text animation
      gsap.from(".hero-title-line", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out",
      });

      gsap.from([".hero-subtitle", ".hero-description", ".hero-buttons"], {
        y: 50,
        opacity: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.5,
      });

      // Image reveal animation
      gsap.from(".hero-image-container", {
        scale: 1.2,
        x: 50,
        opacity: 0,
        duration: 2,
        ease: "power3.out",
      });

      // Parallax effect on scroll
      gsap.to(".hero-image", {
        y: -50,
        scrollTrigger: {
           scale: 1.2,
          trigger: containerRef.current,
          start: "top top",
           opacity: 0,
        duration: 2,
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section 
      ref={containerRef}
      className="min-h-[80vh] flex flex-col-reverse md:flex-row items-start justify-between border-b border-[#2A2A2A] pb-24 pt-32 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyanide/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyanide/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        className="w-full md:w-1/2 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <p 
          className="mono-ui text-cyanide text-xs uppercase tracking-widest mb-8 hero-subtitle"
        >
          System Status: Active
        </p>
        
        <h1 
          className="serif-display hero-title text-[100px] md:text-[160px] leading-[0.85] italic font-light text-white mb-12"
        >
          <span className="block overflow-hidden">
            <span className="hero-title-line block">Visual</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-title-line block">Precision</span>
          </span>
        </h1>
        
        <div 
          className="max-w-md border-l border-cyanide pl-8 py-2 hero-description"
        >
          <p className="font-body-lg text-white/70">
            A specialized engineer bridging the gap between high-performance systems and radical aesthetic minimalism. Obsessed with the void.
          </p>
        </div>
        
        <div className="mt-12 flex gap-6 hero-buttons">
          <button className="bg-white text-black px-8 py-4 font-bold hover:bg-cyanide transition-all duration-300">
            VIEW PROJECTS
          </button>
          <button className="border border-white/20 text-white px-8 py-4 font-bold hover:bg-white/5 transition-all duration-300">
            LEARN MORE
          </button>
        </div>
      </motion.div>

      <div className="w-full md:w-1/3 mt-12 md:mt-0 flex flex-col justify-end items-end h-full z-10">
        <div 
          className="hero-image-container relative w-full aspect-[3/4] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 bg-gradient-to-tr from-cyanide/5 to-transparent"
        >
          <div className="hero-image h-full relative">
            <Image 
              alt="Developer Portrait" 
              className="object-container drop-shadow-[0_0_20px_rgba(47,217,244,0.1)]" 
              src="https://i.ibb.co.com/cc6pFkMb/Gemini-Generated-Image-lojvjplojvjplojv-removebg-preview.png" 
              fill
              priority
            />
          </div>
          <div className="absolute top-4 right-4 bg-white text-black px-4 py-1 text-xs mono-ui z-20">001_ARCHIVE</div>
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
