"use client";

import React from "react";
import { Trophy } from "lucide-react";

export default function HeritageTimeline() {
  const milestones = [
    {
      year: "1955",
      title: "YA-1 Red Dragonfly",
      desc: "Yamaha Motor Company founded. The YA-1 takes immediate victory in Mount Fuji Ascent race on debut.",
    },
    {
      year: "1978",
      title: "King Kenny & The OW35K",
      desc: "Kenny Roberts becomes the first American 500cc Grand Prix World Champion on legendary Yamaha yellow-black speedblocks.",
    },
    {
      year: "1998",
      title: "The Genesis YZF-R1",
      desc: "Rewrote superbike history with vertically stacked gearbox shafts, compact Deltabox frame, and 1:1 power-to-weight philosophy.",
    },
    {
      year: "2026+",
      title: "HalvenMotos V4 Era",
      desc: "The pinnacle fusion of Yamaha MotoGP telemetry, crossplane V4 architecture, and bespoke aerodynamic dominance.",
    },
  ];

  return (
    <section className="relative bg-white py-28 px-6 lg:px-16 text-[#0C2B4E] border-t border-[#0C2B4E]/10">
      <div className="max-w-7xl mx-auto">
        <div data-gsap="heading" className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D546C]/10 text-[#1D546C] text-xs font-bold uppercase tracking-wider mb-4 border border-[#1D546C]/20">
            <Trophy className="w-3.5 h-3.5" /> 7 Decades of Supremacy
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C2B4E]">
            MOTORSPORT RACING BLOODLINE
          </h2>
          <p className="max-w-xl text-[#1A3D64] text-sm md:text-base mt-4">
            From the Isle of Man TT to the MotoGP podium, every HalvenMotos machine
            carries the soul of world champions.
          </p>
        </div>

        {/* Timeline Grid */}
        <div data-gsap="card-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((item) => (
            <div
              key={item.year}
              data-gsap="card"
              className="relative p-8 rounded-3xl bg-white border border-[#1A3D64]/15 hover:border-[#1D546C] hover:shadow-xl transition-all duration-300 group"
            >
              <div className="text-4xl font-black text-[#0C2B4E] group-hover:text-[#1D546C] transition-colors mb-4 font-mono">
                {item.year}
              </div>
              <h3 className="text-lg font-bold text-[#0C2B4E] mb-2">{item.title}</h3>
              <p className="text-sm text-[#1A3D64] leading-relaxed">{item.desc}</p>
              <div className="absolute top-8 right-8 w-2.5 h-2.5 rounded-full bg-[#1D546C] opacity-30 group-hover:opacity-100 group-hover:scale-125 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
