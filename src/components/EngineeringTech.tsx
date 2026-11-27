"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Gauge, ShieldCheck, Flame } from "lucide-react";

export default function EngineeringTech() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const features = [
    {
      id: "engine",
      title: "1200cc Crossplane V4",
      sub: "Motorsport Heritage",
      icon: Flame,
      stat: "220 HP",
      statLabel: "Peak Output @ 14,500 RPM",
      desc: "Derived straight from Yamaha MotoGP championship prototypes, the crossplane crankshaft architecture gives uneven firing intervals, granting seamless torque delivery and unmatched throttle grip off the apex.",
      details: [
        "Titanium intake valves & connecting rods",
        "Dual fuel injector per cylinder with high atomization",
        "Ride-by-Wire throttle with selectable engine brake management",
      ],
    },
    {
      id: "aerodynamics",
      title: "Active Aero Carbon Fairings",
      sub: "Wind Tunnel Sculpted",
      icon: Gauge,
      stat: "24 kg",
      statLabel: "Downforce at 250 km/h",
      desc: "Integrated carbon-fiber winglets develop immense downforce without penalizing top-line drag. Stability under heavy braking is maximized while eliminating wheelie tendencies under brutal acceleration.",
      details: [
        "Pre-preg autoclave carbon fiber composite",
        "Wind-tunnel optimized front scoop cooling intake",
        "Low drag aerodynamic profile co-designed in Iwata",
      ],
    },
    {
      id: "electronics",
      title: "6-Axis IMU & Race Suite",
      sub: "Cognitive Telemetry",
      icon: Cpu,
      stat: "125 Hz",
      statLabel: "Realtime Gyroscopic Processing",
      desc: "State-of-the-art Inertial Measurement Unit samples roll, pitch, and yaw over a hundred times per second to govern Lean-sensitive Traction Control, Slide Control, and Launch Assistance.",
      details: [
        "9-level adjustable Slide Control System (SCS)",
        "Bi-directional Quickshifter with auto-blip throttle match",
        "GPS lap trigger and corner-by-corner predictive mapping",
      ],
    },
    {
      id: "chassis",
      title: "Deltabox Aluminum Frame",
      sub: "Structural Masterpiece",
      icon: ShieldCheck,
      stat: "178 kg",
      statLabel: "Dry Kerb Weight",
      desc: "Gravity-cast Deltabox chassis blends high torsional rigidity with tuned lateral flex, providing razor-sharp feedback from the front tire contact patch into the rider's palms.",
      details: [
        "Electronic Öhlins semi-active smart EC suspension",
        "Brembo Stylema monobloc 330mm radial calipers",
        "Ultra-light forged magnesium 17-inch race wheels",
      ],
    },
  ];

  return (
    <section className="relative bg-white py-28 px-6 lg:px-16 text-[#0C2B4E] overflow-hidden border-t border-[#0C2B4E]/10">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div data-gsap="heading" className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-1 bg-[#1D546C] inline-block rounded-full" />
              <span className="text-[#1D546C] text-xs uppercase tracking-widest font-extrabold">
                Iwata Engineering Protocol
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C2B4E]">
              PURE RACING ARCHITECTURE
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#1A3D64]">
            Crafted without compromises. Every line, valve, and sensor on the
            HalvenMotos series echoes six decades of Yamaha victory on world circuits.
          </p>
        </div>

        {/* Feature Tabs */}
        <div data-gsap="card-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={feat.id}
                data-gsap="card"
                onClick={() => setActiveTab(idx)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 ${
                  isActive
                    ? "bg-[#0C2B4E] border-[#0C2B4E] text-white shadow-xl shadow-[#0C2B4E]/20"
                    : "bg-white border-[#1A3D64]/15 hover:border-[#1A3D64]/30 hover:bg-[#0C2B4E]/5 text-[#0C2B4E]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                    isActive ? "bg-white text-[#0C2B4E]" : "bg-[#0C2B4E]/10 text-[#0C2B4E]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[11px] uppercase tracking-wider font-semibold block mb-1 ${isActive ? "text-white/70" : "text-[#1A3D64]"}`}>
                  {feat.sub}
                </span>
                <span className={`text-base font-bold block ${isActive ? "text-white" : "text-[#0C2B4E]"}`}>
                  {feat.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Feature Active Display Panel */}
        <div data-gsap="scale-in">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-[#1A3D64]/15 bg-white p-8 md:p-12 shadow-xl"
          >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Info side */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#1D546C]/10 text-[#1D546C] border border-[#1D546C]/20">
                {features[activeTab].sub}
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0C2B4E]">
                {features[activeTab].title}
              </h3>
              <p className="text-[#1A3D64] text-base md:text-lg leading-relaxed">
                {features[activeTab].desc}
              </p>

              <div className="space-y-3 pt-2">
                {features[activeTab].details.map((detail, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-[#0C2B4E]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D546C] mt-2 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stat side */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-[#1A3D64]/15 shadow-lg text-center">
              <div className="text-5xl sm:text-7xl font-black text-[#0C2B4E] mb-2 font-mono">
                {features[activeTab].stat}
              </div>
              <p className="text-sm uppercase tracking-wider text-[#1A3D64] font-semibold mb-6">
                {features[activeTab].statLabel}
              </p>
              <div className="w-full pt-4 border-t border-[#0C2B4E]/10 flex justify-around text-xs text-[#1A3D64]">
                <div>
                  <span className="block font-bold text-[#0C2B4E] text-sm">Track Mode</span>
                  Optimized
                </div>
                <div>
                  <span className="block font-bold text-[#0C2B4E] text-sm">Telemetry</span>
                  Synchronized
                </div>
                <div>
                  <span className="block font-bold text-[#0C2B4E] text-sm">Factory</span>
                  Warranty Valid
                </div>
              </div>
            </div>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
