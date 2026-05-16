import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";

export default function ServiceHero() {
  return (
    <section className="relative bg-[#1A1A1A] py-24 md:py-32 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1600&q=80"
          alt="Barber tools laid out"
          fill
          className="object-cover object-center opacity-20"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/90 to-[#1A1A1A]/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">
            Full Price List
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#F5F1EA] leading-none mb-6">
            Services &amp;
            <br />
            <span className="text-[#C1440E]">Prices</span>
          </h1>
          <p className="text-[#F5F1EA]/60 text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
            Every service includes a consultation. Walk-ins welcome — book
            online to guarantee your slot with a specific barber.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-8 py-4 text-sm transition-colors"
          >
            <CalendarDays className="w-5 h-5" />
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}
