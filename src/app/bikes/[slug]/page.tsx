import Link from "next/link";
import { notFound } from "next/navigation";
import { BIKES } from "@/data/bikes";
import { formatBDT } from "@/lib/emi";
import { ArrowLeft, ShieldCheck, Zap, Gauge, Fuel, Calendar } from "lucide-react";
import Bike3DInspector from "@/components/Bike3DInspector";

export function generateStaticParams() {
  return BIKES.map((bike) => ({
    slug: bike.slug,
  }));
}

export default async function BikeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bike = BIKES.find((b) => b.slug === slug);

  if (!bike) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-[#0C2B4E] py-16 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#1D546C] hover:text-[#0C2B4E] transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Lineup
        </Link>

        {/* 3D Stage Section */}
        <div className="relative rounded-3xl bg-white border border-[#1A3D64]/15 p-8 sm:p-14 shadow-2xl mb-12 overflow-hidden flex flex-col items-center justify-center min-h-[460px]">
          {/* Ambient Glow */}
          <div
            className="absolute inset-0 opacity-10 blur-3xl rounded-3xl pointer-events-none"
            style={{ background: "#1D546C" }}
          />

          <span className="text-xs uppercase font-extrabold tracking-widest text-[#1D546C] mb-2">
            3D Inspection Stage • Drag & Rotate
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-2 text-[#0C2B4E]">
            {bike.name}
          </h1>
          <p className="text-2xl font-black text-[#1D546C] font-mono mb-8">
            {formatBDT(bike.price)}
          </p>

          <Bike3DInspector bike={bike} />

          {/* Action Triggers */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              href={`/book?bike=${bike.slug}`}
              className="px-8 py-3.5 rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold text-xs uppercase tracking-wider transition shadow-md shadow-[#0C2B4E]/25 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Test Ride
            </Link>
            <Link
              href={`/compare?bikes=${bike.slug}`}
              className="px-6 py-3.5 rounded-full bg-white text-[#0C2B4E] border border-[#1A3D64]/20 hover:bg-[#0C2B4E]/5 font-bold text-xs uppercase tracking-wider transition shadow-sm"
            >
              Compare Specs
            </Link>
          </div>
        </div>

        {/* Key Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white border border-[#1A3D64]/15 rounded-2xl p-6 text-center shadow-lg">
            <Zap className="w-6 h-6 text-[#1D546C] mx-auto mb-2" />
            <div className="text-2xl font-black text-[#0C2B4E] font-mono">{bike.engine.ps} PS</div>
            <div className="text-xs text-[#1A3D64] uppercase mt-1 font-semibold">Peak Horsepower</div>
          </div>
          <div className="bg-white border border-[#1A3D64]/15 rounded-2xl p-6 text-center shadow-lg">
            <Gauge className="w-6 h-6 text-[#0C2B4E] mx-auto mb-2" />
            <div className="text-2xl font-black text-[#0C2B4E] font-mono">{bike.engine.nm} Nm</div>
            <div className="text-xs text-[#1A3D64] uppercase mt-1 font-semibold">Torque Output</div>
          </div>
          <div className="bg-white border border-[#1A3D64]/15 rounded-2xl p-6 text-center shadow-lg">
            <Fuel className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
            <div className="text-2xl font-black text-[#0C2B4E] font-mono">{bike.mileage} km/L</div>
            <div className="text-xs text-[#1A3D64] uppercase mt-1 font-semibold">Tested Mileage</div>
          </div>
          <div className="bg-white border border-[#1A3D64]/15 rounded-2xl p-6 text-center shadow-lg">
            <ShieldCheck className="w-6 h-6 text-[#1D546C] mx-auto mb-2" />
            <div className="text-2xl font-black text-[#0C2B4E] font-mono">{bike.weight} kg</div>
            <div className="text-xs text-[#1A3D64] uppercase mt-1 font-semibold">Kerb Weight</div>
          </div>
        </div>

        {/* Features list */}
        <div className="bg-white border border-[#1A3D64]/15 rounded-3xl p-8 mb-12 shadow-xl">
          <h2 className="text-xl font-bold mb-6 text-[#0C2B4E]">Engineered Highlights & Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bike.features.map((feat, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-bold text-[#0C2B4E] text-base">{feat.title}</h3>
                <p className="text-sm text-[#1A3D64] leading-relaxed">{feat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
