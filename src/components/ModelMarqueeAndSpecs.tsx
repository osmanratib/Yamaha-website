"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { BIKES } from "@/data/bikes";

export function ModelMarquee() {
  return (
    <div data-gsap="marquee-line" className="relative w-full overflow-hidden py-10 bg-white border-y border-[#0C2B4E]/10 select-none">
      <div className="flex w-max animate-marquee gap-12 text-5xl md:text-7xl font-black uppercase tracking-widest text-transparent stroke-text-navy opacity-40 hover:opacity-90 transition-opacity">
        {[...BIKES, ...BIKES, ...BIKES].map((bike, idx) => (
          <Link
            key={idx}
            href={`/bikes/${bike.slug}`}
            className="hover:text-[#1D546C] transition-colors cursor-pointer"
          >
            {bike.name} •
          </Link>
        ))}
      </div>
      <style jsx>{`
        .stroke-text-navy {
          -webkit-text-stroke: 1.5px #0C2B4E;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 32s linear infinite;
        }
      `}</style>
    </div>
  );
}

export function PowerAtAGlance() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  return (
    <section ref={containerRef} className="py-28 px-6 lg:px-16 bg-white text-[#0C2B4E] overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div data-gsap="heading" className="text-center mb-16">
          <span className="text-[#1D546C] text-xs uppercase tracking-widest font-extrabold block mb-2">
            Performance Metrics
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C2B4E]">
            Power At A Glance
          </h2>
          <p className="text-[#1A3D64] text-sm mt-3 max-w-lg mx-auto">
            3D dynamic perspective panel comparing peak horsepower outputs across the current Yamaha fleet.
          </p>
        </div>

        <motion.div
          style={{
            rotateX,
            scale,
            transformPerspective: 1200,
          }}
          className="rounded-3xl bg-white border border-[#1A3D64]/15 p-8 sm:p-12 shadow-2xl space-y-6"
        >
          {BIKES.map((bike) => {
            const maxPs = 20;
            const percentage = Math.min(100, Math.round((bike.engine.ps / maxPs) * 100));

            return (
              <div key={bike.slug} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#0C2B4E]">{bike.name}</span>
                    <span className="text-xs text-[#1A3D64]">({bike.engine.cc}cc)</span>
                  </div>
                  <span className="font-mono font-bold text-[#1D546C]">{bike.engine.ps} PS</span>
                </div>
                {/* Power Bar */}
                <div className="w-full h-3.5 rounded-full bg-[#0C2B4E]/5 overflow-hidden p-0.5 border border-[#0C2B4E]/10">
                  <div
                    data-gsap="stat-bar"
                    style={{ width: `${percentage}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0C2B4E] via-[#1A3D64] to-[#1D546C] shadow-sm"
                  />
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
