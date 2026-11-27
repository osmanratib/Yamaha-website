import Link from "next/link";
import { FlipCardBookingForm } from "@/components/ShowroomInteractionSections";
import { ArrowLeft } from "lucide-react";

export default function BookPage() {
  return (
    <main className="min-h-screen bg-white text-[#0C2B4E] py-16 px-6 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#1D546C] hover:text-[#0C2B4E] transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Showroom
        </Link>

        <FlipCardBookingForm />
      </div>
    </main>
  );
}
