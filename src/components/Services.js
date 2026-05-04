"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
      
      gsap.from(".service-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 flex flex-col md:flex-row gap-8">
      <div className="md:w-1/3 sticky top-32 h-fit">
        <p className="service-title mono-ui text-white/30 text-xs mb-4">003 / CAPABILITIES</p>
        <h2 className="service-title serif-display text-7xl text-white italic">Execution.</h2>
      </div>
      <div className="md:w-2/3 space-y-16">
        <div className="service-item border-b border-[#2A2A2A] pb-8 flex justify-between items-start group cursor-default">
          <div>
            <h4 className="text-4xl text-white group-hover:text-cyanide transition-colors serif-display">Distributed Systems</h4>
            <p className="max-w-lg mt-4 text-white/50">Architecture that prioritizes zero-latency and extreme scalability. Built for the modern void.</p>
          </div>
          <span className="mono-ui text-white/20 text-4xl">01</span>
        </div>
        <div className="service-item border-b border-[#2A2A2A] pb-8 flex justify-between items-start group cursor-default">
          <div>
            <h4 className="text-4xl text-white group-hover:text-cyanide transition-colors serif-display">Radical Frontend</h4>
            <p className="max-w-lg mt-4 text-white/50">Designing experiences that challenge the status quo through minimalism and technical depth.</p>
          </div>
          <span className="mono-ui text-white/20 text-4xl">02</span>
        </div>
        <div className="service-item border-b border-[#2A2A2A] pb-8 flex justify-between items-start group cursor-default">
          <div>
            <h4 className="text-4xl text-white group-hover:text-cyanide transition-colors serif-display">Identity & Strategy</h4>
            <p className="max-w-lg mt-4 text-white/50">Crafting technical brands that resonate with precision and professional authority.</p>
          </div>
          <span className="mono-ui text-white/20 text-4xl">03</span>
        </div>
      </div>
    </section>
  );
};

export default Services;
