"use client";

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // About title animation
      gsap.from(".about-title-line", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out",
      });

      gsap.from([".about-subtitle", ".about-description", ".about-badges", ".about-button"], {
        y: 50,
    
        duration: 1.5,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.5,
      });

      // Image reveal animation
      gsap.from(".about-image-container", {
        scale: 1.3,
        x: -50,
        opacity: 0,
        duration: 2,
        ease: "power3.out",
      });

      // Parallax effect on scroll
      gsap.to(".about-image", {
        y: 30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          
          scrub: true,
        },
      });

      // Stats counter animation
      gsap.from(".stat-number", {
        textContent: 0,
        duration: 2,
        ease: "power2.out",
        delay: 0.8,
        snap: { textContent: 1 },
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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
    <section id='about' 
      ref={containerRef}
      className="min-h-screen flex flex-col-reverse justify-center border-b border-[#2A2A2A] py-32 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-container/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-primary-container/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Profile Image Side */}
          <motion.div 
            className="md:col-span-5 flex justify-center order-2 md:order-1"
            ref={imageRef}
            variants={itemVariants}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-2xl group-hover:bg-primary-container/40 transition-all duration-500"></div>
              <div className="about-image-container relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-primary-fixed-dim p-2 shadow-lg overflow-hidden" style={{boxShadow: '0 0 30px 5px rgba(0, 218, 243, 0.15)'}}>
                <div className="about-image h-full w-full relative">
                  <Image 
                    alt="Profile image of a young creative developer" 
                    className="object-contain rounded-full" 
                    src="https://i.ibb.co.com/cc6pFkMb/Gemini-Generated-Image-lojvjplojvjplojv-removebg-preview.png"
                    fill
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-surface-container-highest border border-outline-variant p-4 rounded-xl shadow-xl">
                <span className="material-symbols-outlined text-primary-container block text-2xl">terminal</span>
              </div>
            </div>
          </motion.div>

          {/* Bio Text Side */}
          <motion.div 
            className="md:col-span-7 flex flex-col gap-6 order-1 md:order-2"
            ref={textRef}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="flex items-center gap-3 about-subtitle" variants={itemVariants}>
              <div className="h-px w-12 bg-primary-container"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-on-background">
                <span className="block overflow-hidden">
                  <span className="about-title-line block">& About Me</span>
                </span>
              </h2>
            </motion.div>

            <motion.div className="space-y-6 about-description" variants={itemVariants}>
              <p className="text-lg text-on-surface-variant leading-relaxed font-body-lg">
                I am a passionate <span className="text-primary-container font-semibold">Web Developer</span> dedicated to crafting immersive digital experiences. My journey in technology is driven by a desire to build seamless <span className="text-primary-container font-semibold">Applications</span> that bridge the gap between complex backend logic and intuitive user interfaces.
              </p>
              <p className="text-lg text-on-surface-variant leading-relaxed font-body-lg">
                With a strong <span className="text-primary-container font-semibold">Front-End Focus</span>, I specialize in modern JavaScript frameworks and responsive design systems. Currently, I am expanding my portfolio with diverse <span className="text-primary-container font-semibold">Full-Stack Projects</span> that challenge the boundaries of what is possible on the web today.
              </p>
            </motion.div>
            
            {/* Skills Badges */}
            <motion.div className="flex flex-wrap gap-4 pt-2 about-badges" variants={itemVariants}>
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full border border-outline-variant/30 hover:border-primary-container/50 hover:bg-surface-container-high transition-all duration-300">
                <span className="material-symbols-outlined text-sm text-primary-container">code</span>
                <span className="text-sm font-medium">React / Next.js</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full border border-outline-variant/30 hover:border-primary-container/50 hover:bg-surface-container-high transition-all duration-300">
                <span className="material-symbols-outlined text-sm text-primary-container">database</span>
                <span className="text-sm font-medium">MongoDB / Express</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full border border-outline-variant/30 hover:border-primary-container/50 hover:bg-surface-container-high transition-all duration-300">
                <span className="material-symbols-outlined text-sm text-primary-container">brush</span>
                <span className="text-sm font-medium">UI/UX Design</span>
              </div>
            </motion.div>

            {/* Download Resume Button */}
            <motion.div className="pt-4 about-button" variants={itemVariants}>
              <button className="inline-flex items-center gap-2 bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95">
                Download Resume
                <span className="material-symbols-outlined">download</span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-32"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div 
            className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20 hover:border-primary-container/30 hover:bg-surface-container transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="text-primary-container text-4xl font-bold mb-2 stat-number">10+</div>
            <div className="text-on-surface-variant font-medium">Months Experience</div>
          </motion.div>
          <motion.div 
            className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20 hover:border-primary-container/30 hover:bg-surface-container transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="text-primary-container text-4xl font-bold mb-2 stat-number">20+</div>
            <div className="text-on-surface-variant font-medium">Projects Done</div>
          </motion.div>
          <motion.div 
            className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20 hover:border-primary-container/30 hover:bg-surface-container transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="text-primary-container text-4xl font-bold mb-2 stat-number">1</div>
            <div className="text-on-surface-variant font-medium">Happy Clients</div>
          </motion.div>
          <motion.div 
            className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20 hover:border-primary-container/30 hover:bg-surface-container transition-all duration-300 group"
            variants={itemVariants}
          >
            <div className="text-primary-container text-4xl font-bold mb-2 stat-number">0</div>
            <div className="text-on-surface-variant font-medium">Awards Won</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
