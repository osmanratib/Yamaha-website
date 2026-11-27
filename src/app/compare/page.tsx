import { Suspense } from "react";
import Link from "next/link";
import { BIKES } from "@/data/bikes";
import { formatBDT } from "@/lib/emi";
import { ArrowLeft } from "lucide-react";

async function CompareContent({
  searchParams,
}: {
  searchParams: Promise<{ bikes?: string }>;
}) {
  const params = await searchParams;
  const bikeSlugs = params.bikes ? params.bikes.split(",") : ["r15-v4", "mt-15-v2"];
  const selectedBikes = BIKES.filter((b) => bikeSlugs.includes(b.slug));

  return (
    <div className="overflow-x-auto bg-white border border-[#1A3D64]/15 rounded-3xl p-6 shadow-xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[#0C2B4E]/10">
            <th className="p-4 text-xs font-bold uppercase text-[#1A3D64] w-1/4">Specs</th>
            {selectedBikes.map((bike) => (
              <th key={bike.slug} className="p-4 min-w-[220px]">
                <div className="space-y-2">
                  <img src={bike.image} alt={bike.name} className="h-28 object-contain filter drop-shadow-md" />
                  <h3 className="text-lg font-bold text-[#0C2B4E]">{bike.name}</h3>
                  <div className="text-xl font-black text-[#1D546C] font-mono">
                    {formatBDT(bike.price)}
                  </div>
                  <Link
                    href={`/book?bike=${bike.slug}`}
                    className="inline-block px-4 py-1.5 rounded-lg bg-[#0C2B4E] hover:bg-[#1A3D64] text-white text-xs font-bold uppercase transition"
                  >
                    Book Test Ride
                  </Link>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#0C2B4E]/10 text-sm text-[#0C2B4E]">
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Category</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-semibold">{b.series}</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Engine Displacement</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-mono font-bold text-[#0C2B4E]">{b.engine.cc} cc</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Max Horsepower</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-mono font-bold text-[#1D546C]">{b.engine.ps} PS</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Max Torque</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-mono">{b.engine.nm} Nm</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Kerb Weight</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-mono">{b.weight} kg</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Fuel Tank Capacity</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-mono">{b.fuelTank} Litres</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Estimated Mileage</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-mono text-emerald-600 font-bold">{b.mileage} km/L</td>
            ))}
          </tr>
          <tr>
            <td className="p-4 font-bold text-[#1A3D64]">Braking Safety</td>
            {selectedBikes.map((b) => (
              <td key={b.slug} className="p-4 font-medium">
                {b.abs ? "Dual-channel ABS" : "Drum / Disc Standard"}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function ComparePage(props: {
  searchParams: Promise<{ bikes?: string }>;
}) {
  return (
    <main className="min-h-screen bg-white text-[#0C2B4E] py-16 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#1D546C] hover:text-[#0C2B4E] transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Showroom
        </Link>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-[#0C2B4E]">
          Compare Yamaha Motorcycles
        </h1>
        <p className="text-[#1A3D64] text-sm mb-12">
          Side by side technical breakdown to help you pick the right ride for Bangladesh roads.
        </p>

        <Suspense fallback={<div className="text-center py-12 text-[#1A3D64]">Loading bike specs...</div>}>
          <CompareContent searchParams={props.searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
