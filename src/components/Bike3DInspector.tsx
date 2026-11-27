"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { RotateCw, RotateCcw, ZoomIn, ZoomOut, Move3d } from "lucide-react";
import type { Bike } from "@/data/bikes";

interface Bike3DInspectorProps {
  bike: Bike;
}

const ANGLE_PRESETS = [
  { label: "Front 3/4", rx: -6, ry: -24 },
  { label: "Side Profile", rx: 0, ry: 0 },
  { label: "Rear 3/4", rx: -6, ry: 24 },
  { label: "Top Orbit", rx: 18, ry: -12 },
] as const;

export default function Bike3DInspector({ bike }: Bike3DInspectorProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [rotX, setRotX] = useState(-6);
  const [rotY, setRotY] = useState(-18);
  const [zoom, setZoom] = useState(1);
  const [autoSpin, setAutoSpin] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const targetRot = useRef({ x: -6, y: -18 });
  const currentRot = useRef({ x: -6, y: -18 });
  const dragOrigin = useRef({ x: 0, y: 0, startRx: -6, startRy: -18 });

  const activeColor = bike.colors[selectedColorIdx] ?? {
    name: bike.series,
    hex: bike.accentColor,
    image: bike.image,
  };

  // Smooth spring/damping animation loop + optional auto-spin
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      if (autoSpin && !isDragging) {
        targetRot.current.y += 0.45;
      }

      currentRot.current.x += (targetRot.current.x - currentRot.current.x) * 0.14;
      currentRot.current.y += (targetRot.current.y - currentRot.current.y) * 0.14;

      setRotX(currentRot.current.x);
      setRotY(currentRot.current.y);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin, isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setAutoSpin(false);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      startRx: targetRot.current.x,
      startRy: targetRot.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;

    targetRot.current.y = dragOrigin.current.startRy + dx * 0.45;
    targetRot.current.x = Math.max(-28, Math.min(28, dragOrigin.current.startRx - dy * 0.25));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }
  };

  const applyPreset = useCallback((rx: number, ry: number) => {
    setAutoSpin(false);
    targetRot.current = { x: rx, y: ry };
  }, []);

  const resetView = useCallback(() => {
    setAutoSpin(false);
    targetRot.current = { x: -6, y: -18 };
    setZoom(1);
  }, []);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
    setZoom((prev) => Math.max(0.8, Math.min(1.45, Number((prev - e.deltaY * 0.001).toFixed(2)))));
  };

  // Compute subtle shadow offset from rotation
  const shadowOffsetX = Math.sin((rotY * Math.PI) / 180) * 28;
  const normalizedY = ((rotY % 360) + 360) % 360;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Interactive 3D Viewport */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className={`relative w-full max-w-3xl h-72 sm:h-96 flex items-center justify-center select-none touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1200px" }}
      >
        {/* 3D Turntable Pedestal Ring */}
        <div
          className="absolute bottom-6 w-[78%] max-w-md h-32 rounded-full border-2 border-[#0C2B4E]/15 pointer-events-none"
          style={{
            transform: `rotateX(76deg) rotateZ(${rotY}deg) scale(${zoom})`,
            background:
              "radial-gradient(circle, rgba(29,84,108,0.10) 0%, rgba(12,43,78,0.03) 65%, transparent 100%)",
            boxShadow: "0 0 40px rgba(12,43,78,0.08)",
          }}
        >
          <div className="absolute inset-3 rounded-full border border-dashed border-[#1D546C]/30" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#1D546C]" />
        </div>

        {/* Dynamic Floor Shadow */}
        <div
          className="absolute bottom-9 w-64 sm:w-80 h-7 rounded-full bg-[#0C2B4E]/20 blur-xl pointer-events-none transition-opacity"
          style={{
            transform: `translateX(${-shadowOffsetX}px) scale(${0.92 * zoom})`,
          }}
        />

        {/* 3D Transformed Bike Card/Model */}
        <div
          className="relative w-full h-full flex items-center justify-center pointer-events-none"
          style={{
            transformStyle: "preserve-3d",
            transform: `scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          {/* Specular Depth Backdrop */}
          <div
            className="absolute w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{
              background: activeColor.hex || "#1D546C",
              transform: "translateZ(-60px)",
            }}
          />

          <img
            src={activeColor.image || bike.image}
            alt={`${bike.name} - ${activeColor.name}`}
            draggable={false}
            className="max-h-[82%] max-w-[90%] object-contain rounded-2xl filter drop-shadow-[0_24px_32px_rgba(12,43,78,0.28)]"
            style={{
              transform: "translateZ(40px)",
            }}
          />
        </div>

        {/* Live Telemetry HUD Pill */}
        <div className="absolute top-2 right-2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-[#1A3D64]/15 shadow-sm text-[11px] font-mono text-[#1A3D64] pointer-events-none">
          <Move3d className="w-3.5 h-3.5 text-[#1D546C]" />
          <span>{Math.round(normalizedY)}°</span>
          <span className="text-[#0C2B4E]/30">|</span>
          <span>{Math.round(zoom * 100)}%</span>
        </div>
      </div>

      {/* Controls Bar: Presets, Auto-Rotate & Zoom */}
      <div className="w-full max-w-3xl mt-4 pt-4 border-t border-[#0C2B4E]/10 flex flex-wrap items-center justify-between gap-3">
        {/* Camera Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {ANGLE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.rx, preset.ry)}
              className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#0C2B4E]/5 hover:bg-[#0C2B4E] hover:text-white text-[#0C2B4E] border border-[#0C2B4E]/10 transition"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Spin & Zoom Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 border transition ${
              autoSpin
                ? "bg-[#0C2B4E] text-white border-[#0C2B4E]"
                : "bg-white text-[#0C2B4E] border-[#1A3D64]/20 hover:bg-[#0C2B4E]/5"
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoSpin ? "animate-spin" : ""}`} />
            {autoSpin ? "Spinning" : "360° Spin"}
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(2))))}
            aria-label="Zoom out"
            className="p-2 rounded-full bg-white text-[#0C2B4E] border border-[#1A3D64]/20 hover:bg-[#0C2B4E]/5 transition"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.1).toFixed(2))))}
            aria-label="Zoom in"
            className="p-2 rounded-full bg-white text-[#0C2B4E] border border-[#1A3D64]/20 hover:bg-[#0C2B4E]/5 transition"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset 3D view"
            className="p-2 rounded-full bg-white text-[#0C2B4E] border border-[#1A3D64]/20 hover:bg-[#0C2B4E]/5 transition"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Paint Variant Switcher */}
      {bike.colors.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {bike.colors.map((c, idx) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelectedColorIdx(idx)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                selectedColorIdx === idx
                  ? "bg-[#0C2B4E] text-white border-[#0C2B4E] shadow-sm"
                  : "bg-white text-[#1A3D64] border-[#1A3D64]/20 hover:border-[#1D546C]"
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-white/50 shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
