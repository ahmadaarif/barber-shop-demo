"use client";

import { useState } from "react";
import Image from "next/image";

const filters = ["All", "Fade", "Beard", "Designs", "Classic"] as const;
type Filter = (typeof filters)[number];

const photos = [
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80", alt: "Skin fade", tag: "Fade", tall: true },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80", alt: "Beard trim and shaping", tag: "Beard", tall: false },
  { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80", alt: "Classic haircut", tag: "Classic", tall: false },
  { src: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&q=80", alt: "High skin fade", tag: "Fade", tall: false },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80", alt: "Barber at work", tag: "Classic", tall: true },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&q=80", alt: "Hot towel shave", tag: "Beard", tall: false },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80", alt: "Taper fade", tag: "Fade", tall: false },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80", alt: "Barber tools", tag: "Classic", tall: false },
  { src: "https://images.unsplash.com/photo-1519735777090-ec97162dc266?w=800&q=80", alt: "Hair design", tag: "Designs", tall: true },
  { src: "https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?w=800&q=80", alt: "Scissor cut", tag: "Classic", tall: false },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", alt: "Mid fade", tag: "Fade", tall: false },
  { src: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=800&q=80", alt: "Beard styling", tag: "Beard", tall: false },
];

export default function GalleryGrid() {
  const [active, setActive] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = active === "All" ? photos : photos.filter((p) => p.tag === active);

  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`text-xs uppercase tracking-widest font-medium px-5 py-2.5 transition-colors ${
                active === f
                  ? "bg-[#1A1A1A] text-[#F5F1EA]"
                  : "border border-[#1A1A1A]/20 text-[#1A1A1A]/60 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-[#1A1A1A]/30">
            {visible.length} photos
          </span>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-1 space-y-1">
          {visible.map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              className={`relative overflow-hidden group cursor-pointer break-inside-avoid ${
                photo.tall ? "aspect-[3/4]" : "aspect-square"
              }`}
              onClick={() => setLightbox(photos.indexOf(photo))}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/40 transition-colors duration-300 flex items-end p-3">
                <span className="font-display text-white text-xs tracking-widest uppercase translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {photo.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-14 border-t border-[#1A1A1A]/10 pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="font-display text-2xl text-[#1A1A1A]">See more on Instagram</p>
            <p className="text-sm text-[#1A1A1A]/50 mt-1">Fresh cuts posted weekly @sharpcutsmcr</p>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#C1440E] text-[#F5F1EA] font-display tracking-widest uppercase px-7 py-3.5 text-sm transition-colors"
          >
            Follow @sharpcutsmcr
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/60 hover:text-white text-3xl leading-none"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          {/* Prev */}
          {lightbox > 0 && (
            <button
              className="absolute left-4 text-white/60 hover:text-white text-4xl leading-none"
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
            >
              ‹
            </button>
          )}
          <div
            className="relative max-w-2xl w-full max-h-[85vh] aspect-square"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
          {/* Next */}
          {lightbox < photos.length - 1 && (
            <button
              className="absolute right-4 text-white/60 hover:text-white text-4xl leading-none"
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
            >
              ›
            </button>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="text-white/40 text-xs uppercase tracking-widest">
              {photos[lightbox].tag}
            </span>
            <span className="text-white/20 text-xs">{lightbox + 1} / {photos.length}</span>
          </div>
        </div>
      )}
    </section>
  );
}
