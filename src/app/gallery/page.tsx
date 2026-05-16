import { Metadata } from "next";
import Image from "next/image";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse recent cuts from Sharp Cuts Manchester — skin fades, beard trims, designs and classic cuts. Fresh work posted weekly.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1A1A1A] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=1600&q=80"
            alt="Gallery of haircuts"
            fill
            className="object-cover opacity-25"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">Fresh Cuts</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#F5F1EA] leading-none mb-4">
            The Gallery
          </h1>
          <p className="text-[#F5F1EA]/60 text-base sm:text-lg max-w-md leading-relaxed">
            Every cut is a canvas. Filter by style — fades, beards, designs, classics.
          </p>
        </div>
      </section>

      <GalleryGrid />
    </>
  );
}
