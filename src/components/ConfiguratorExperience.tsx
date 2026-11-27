"use client";

import React, { useState } from "react";
import { Volume2, Play, Activity } from "lucide-react";
import { SLIDES } from "./SuperbikeHero";

export default function ConfiguratorExperience() {
  const [selectedSlide, setSelectedSlide] = useState<number>(0);
  const [exhaustMode, setExhaustMode] = useState<"street" | "track">("track");
  const [rimType, setRimType] = useState<"magnesium" | "carbon">("magnesium");
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  const playSuperbikeSound = () => {
    try {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sawtooth";
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(exhaustMode === "track" ? 1800 : 900, ctx.currentTime);

      const baseFreq = exhaustMode === "track" ? 95 : 75;
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.8, ctx.currentTime + 0.6);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, ctx.currentTime + 1.2);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 3.6, ctx.currentTime + 2.0);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, ctx.currentTime + 2.8);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      setIsPlayingAudio(true);
      osc.stop(ctx.currentTime + 3.1);

      setTimeout(() => {
        setIsPlayingAudio(false);
      }, 3100);
    } catch {
      // Audio fallback
    }
  };

  return (
    <section className="relative bg-white py-28 px-6 lg:px-16 text-[#0C2B4E] border-t border-[#0C2B4E]/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div data-gsap="heading" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D546C]/10 text-[#1D546C] text-xs font-bold uppercase tracking-wider mb-4 border border-[#1D546C]/20">
            <Activity className="w-3.5 h-3.5" /> Bespoke Studio
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C2B4E] mb-4">
            CONFIGURE YOUR HALVENMOTOS
          </h2>
          <p className="text-[#1A3D64] text-sm md:text-base">
            Personalize factory paint schemes, acoustics, and ultra-lightweight
            wheel packages handcrafted for performance purists.
          </p>
        </div>

        {/* Studio Box */}
        <div data-gsap="scale-in" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-10 rounded-3xl border border-[#1A3D64]/15 shadow-xl">
          {/* Visual Showcase */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative p-8 rounded-2xl bg-white border border-[#1A3D64]/15 shadow-md min-h-[380px]">
            {/* Color Ambience Glow */}
            <div
              className="absolute inset-0 opacity-15 blur-3xl rounded-2xl transition-all duration-700 pointer-events-none"
              style={{ background: SLIDES[selectedSlide].color }}
            />

            <div className="relative z-10 text-center space-y-4">
              <span className="text-xs uppercase font-mono tracking-widest text-[#1A3D64]">
                Active Specification
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-wide uppercase text-[#0C2B4E]">
                {SLIDES[selectedSlide].name}
              </h3>
              <p className="text-xs text-[#1A3D64] font-mono">
                COLOR CODE: {SLIDES[selectedSlide].color} | EXHAUST:{" "}
                {exhaustMode.toUpperCase()} | WHEELS: {rimType.toUpperCase()}
              </p>

              {/* Engine Rev Acoustic Trigger */}
              <div className="pt-6">
                <button
                  onClick={playSuperbikeSound}
                  disabled={isPlayingAudio}
                  className={`inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    isPlayingAudio
                      ? "bg-[#0C2B4E] text-white animate-pulse"
                      : "bg-[#0C2B4E] hover:bg-[#1A3D64] text-white shadow-md shadow-[#0C2B4E]/20"
                  }`}
                >
                  {isPlayingAudio ? (
                    <>
                      <Volume2 className="w-4 h-4" /> Revving 1200cc V4 Engine...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" /> Acoustic Exhaust Preview
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Spec Highlights Badge */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[11px] text-[#1A3D64] border-t border-[#0C2B4E]/10 pt-3 font-medium">
              <span>Brembo Stylema® Monobloc</span>
              <span>Öhlins Smart EC 3.0</span>
              <span>Quickshift EVO</span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="lg:col-span-5 space-y-8">
            {/* Paint Selector */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-[#1A3D64] mb-3">
                1. Select Factory Satin Finish
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {SLIDES.map((slide, idx) => (
                  <button
                    key={slide.name}
                    onClick={() => setSelectedSlide(idx)}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      selectedSlide === idx
                        ? "border-[#0C2B4E] bg-[#0C2B4E] text-white font-bold shadow-md shadow-[#0C2B4E]/20"
                        : "border-[#1A3D64]/20 bg-white text-[#0C2B4E] hover:border-[#1D546C]"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full shadow-inner border border-white/50 shrink-0"
                      style={{ background: slide.color }}
                    />
                    <span className="text-xs truncate">{slide.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exhaust Mode */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-[#1A3D64] mb-3">
                2. Acoustic Exhaust Profile
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setExhaustMode("track")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    exhaustMode === "track"
                      ? "border-[#0C2B4E] bg-[#0C2B4E] text-white"
                      : "border-[#1A3D64]/20 bg-white text-[#0C2B4E] hover:border-[#1D546C]"
                  }`}
                >
                  <span className="block text-xs font-bold mb-1">
                    Akrapovič Titanium GP
                  </span>
                  <span className={`text-[10px] block ${exhaustMode === "track" ? "text-white/70" : "text-[#1A3D64]"}`}>
                    Full race open baffling, +8 HP
                  </span>
                </button>
                <button
                  onClick={() => setExhaustMode("street")}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    exhaustMode === "street"
                      ? "border-[#0C2B4E] bg-[#0C2B4E] text-white"
                      : "border-[#1A3D64]/20 bg-white text-[#0C2B4E] hover:border-[#1D546C]"
                  }`}
                >
                  <span className="block text-xs font-bold mb-1">
                    Street Silencer Spec
                  </span>
                  <span className={`text-[10px] block ${exhaustMode === "street" ? "text-white/70" : "text-[#1A3D64]"}`}>
                    Euro-5 homologated valve
                  </span>
                </button>
              </div>
            </div>

            {/* Wheels */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-[#1A3D64] mb-3">
                3. Lightweight Wheel Set
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setRimType("magnesium")}
                  className={`p-3 rounded-xl border text-xs font-medium transition ${
                    rimType === "magnesium"
                      ? "border-[#0C2B4E] bg-[#0C2B4E] text-white font-bold"
                      : "border-[#1A3D64]/20 bg-white text-[#0C2B4E]"
                  }`}
                >
                  Forged Magnesium (Gold)
                </button>
                <button
                  onClick={() => setRimType("carbon")}
                  className={`p-3 rounded-xl border text-xs font-medium transition ${
                    rimType === "carbon"
                      ? "border-[#0C2B4E] bg-[#0C2B4E] text-white font-bold"
                      : "border-[#1A3D64]/20 bg-white text-[#0C2B4E]"
                  }`}
                >
                  Structural Carbon Fiber
                </button>
              </div>
            </div>

            {/* CTA Reserve */}
            <div className="pt-2">
              <button className="w-full py-4 rounded-xl bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#0C2B4E]/25 transition-all">
                Reserve Factory Build Allocation
              </button>
              <p className="text-[11px] text-center text-[#1A3D64] mt-2 font-medium">
                Hand-assembled in Yamaha Master Workshop, Iwata Japan. Delivery Q2 2027.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
