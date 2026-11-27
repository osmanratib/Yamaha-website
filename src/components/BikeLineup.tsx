"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { BIKES, Bike } from "@/data/bikes";
import { formatBDT } from "@/lib/emi";
import { ArrowUpRight, Gauge, Zap, Fuel, ShieldCheck } from "lucide-react";

const CATEGORIES = ["All", "Supersport", "Naked", "Commuter", "Scooter"] as const;

function BikeTiltCard({ bike }: { bike: Bike }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -10;
    const rY = ((x - centerX) / centerX) * 10;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      className="group relative rounded-3xl bg-white border border-[#1A3D64]/15 p-6 shadow-xl hover:shadow-2xl hover:border-[#1D546C]/40 transition-all duration-200 ease-out"
    >
      {/* Background Subtle Accent Glow */}
      <div
        className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 pointer-events-none"
        style={{ background: "#1D546C" }}
      />

      {/* Top Badge & Series */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0C2B4E] bg-[#0C2B4E]/5 border border-[#0C2B4E]/10 px-3 py-1 rounded-full">
          {bike.series}
        </span>
        {bike.abs && (
          <span className="text-[10px] font-black uppercase tracking-wider text-[#1D546C] bg-[#1D546C]/10 border border-[#1D546C]/20 px-2 py-0.5 rounded-full flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> ABS
          </span>
        )}
      </div>

      {/* Bike Image with 3D Depth Float */}
      <div
        className="relative w-full h-48 flex items-center justify-center my-2"
        style={{ transform: isHovered ? "translateZ(30px)" : "translateZ(0px)", transition: "transform 0.3s ease" }}
      >
        <img
          src={bike.image}
          alt={bike.name}
          className="max-h-full object-contain filter drop-shadow-[0_12px_20px_rgba(12,43,78,0.25)] group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Bike Name & Price */}
      <div className="mt-4" style={{ transform: "translateZ(20px)" }}>
        <h3 className="text-xl font-bold text-[#0C2B4E] group-hover:text-[#1D546C] transition-colors">
          {bike.name}
        </h3>
        <p className="text-2xl font-black text-[#0C2B4E] mt-1 font-mono">
          {formatBDT(bike.price)}
        </p>
      </div>

      {/* Quick Specs Grid */}
      <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-[#0C2B4E]/10 text-xs text-[#1A3D64]">
        <div className="flex items-center gap-1.5 font-medium">
          <Zap className="w-3.5 h-3.5 text-[#1D546C] shrink-0" />
          <span>{bike.engine.cc} cc</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          <Gauge className="w-3.5 h-3.5 text-[#0C2B4E] shrink-0" />
          <span>{bike.engine.ps} PS</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          <Fuel className="w-3.5 h-3.5 text-[#1D546C] shrink-0" />
          <span>{bike.mileage} km/L</span>
        </div>
      </div>

      {/* CTA Links */}
      <div className="mt-6 flex items-center gap-3">
        <Link
          href={`/bikes/${bike.slug}`}
          className="flex-1 py-2.5 rounded-xl bg-[#0C2B4E] hover:bg-[#1A3D64] text-white text-xs font-bold uppercase tracking-wider text-center transition shadow-md shadow-[#0C2B4E]/20 flex items-center justify-center gap-1.5"
        >
          Inspect 3D <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href={`/book?bike=${bike.slug}`}
          className="px-4 py-2.5 rounded-xl bg-[#0C2B4E]/5 hover:bg-[#0C2B4E]/10 text-[#0C2B4E] text-xs font-bold uppercase tracking-wider transition border border-[#0C2B4E]/15"
        >
          Book Ride
        </Link>
      </div>
    </motion.div>
  );
}

export default function BikeLineup() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredBikes =
    selectedCategory === "All"
      ? BIKES
      : BIKES.filter((b) => b.series === selectedCategory);

  return (
    <section id="lineup" className="relative bg-white py-28 px-6 lg:px-16 text-[#0C2B4E] border-t border-[#0C2B4E]/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div data-gsap="heading" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[#1D546C] text-xs uppercase tracking-widest font-extrabold block mb-2">
              Dhaka Showroom Floor
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C2B4E]">
              Pick a bike. Turn it around.
            </h2>
          </div>
          <p className="text-[#1A3D64] text-sm max-w-sm font-medium">
            Interactive 3D depth cards. Tilt to inspect, explore engine specs, and book an immediate test ride.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-[#0C2B4E] text-white shadow-lg shadow-[#0C2B4E]/25 scale-105"
                  : "bg-white text-[#1A3D64] hover:bg-[#0C2B4E]/5 border border-[#1A3D64]/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bike Tilt Cards Grid */}
        <motion.div layout data-gsap="card-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredBikes.map((bike) => (
              <div key={bike.slug} data-gsap="card">
                <BikeTiltCard bike={bike} />
              </div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
