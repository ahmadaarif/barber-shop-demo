import { Metadata } from "next";
import Image from "next/image";
import FounderStory from "@/components/about/FounderStory";
import TeamSection from "@/components/about/TeamSection";
import Values from "@/components/about/Values";
import ServiceCTA from "@/components/services/ServiceCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Sharp Cuts Manchester — Muslim-owned barber shop on Cheetham Hill Road since 2019. Meet Imran, Asif, and the team.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1A1A1A] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&q=80"
            alt="Inside Sharp Cuts Manchester"
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/85 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">Since 2019</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#F5F1EA] leading-none mb-6">
            About
            <br />
            Sharp Cuts
          </h1>
          <p className="text-[#F5F1EA]/60 text-base sm:text-lg max-w-md leading-relaxed">
            A local barbershop built for Manchester — Halal-friendly, walk-ins
            welcome, qualified barbers.
          </p>
        </div>
      </section>

      <FounderStory />
      <TeamSection />
      <Values />
      <ServiceCTA />
    </>
  );
}
