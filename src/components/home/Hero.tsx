import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#1A1A1A]">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&q=80"
          alt="Barber at work in Sharp Cuts Manchester"
          fill
          className="object-cover object-center opacity-40"
          priority
          sizes="100vw"
        />
        {/* Gradient overlay — left to right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#C1440E]/20 border border-[#C1440E]/40 text-[#C1440E] text-xs uppercase tracking-widest px-3 py-1.5 mb-8">
            <Star className="w-3 h-3 fill-[#C1440E]" />
            <span>Manchester&apos;s #1 Rated Barber Shop</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F5F1EA] leading-none mb-6">
            Manchester&apos;s
            <br />
            <span className="text-[#C1440E]">Sharpest</span>
            <br />
            Cuts Since
            <br />
            2019
          </h1>

          <p className="text-[#F5F1EA]/70 text-base sm:text-lg leading-relaxed mb-10 max-w-md">
            Skin fades, hot towel shaves, beard trims &amp; more. Walk-ins
            welcome. Halal-friendly. Serving Cheetham Hill, Longsight &amp;
            Rusholme.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-8 py-4 text-sm transition-colors"
            >
              <CalendarDays className="w-5 h-5" />
              Book Your Cut
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 border border-[#F5F1EA]/30 hover:border-[#F5F1EA] text-[#F5F1EA] font-display tracking-widest uppercase px-8 py-4 text-sm transition-colors"
            >
              View Prices
            </Link>
          </div>

          {/* Social proof strip */}
          <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C1440E] text-[#C1440E]" />
                ))}
              </div>
              <span className="text-[#F5F1EA]/70 text-sm">4.9 on Google</span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <span className="text-[#F5F1EA]/70 text-sm">127 reviews</span>
            <div className="h-4 w-px bg-white/20" />
            <span className="text-[#F5F1EA]/70 text-sm">Walk-ins welcome</span>
            <div className="h-4 w-px bg-white/20" />
            <span className="text-[#F5F1EA]/70 text-sm">Mon–Sat 9–7</span>
          </div>
        </div>
      </div>

      {/* Decorative vertical text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 opacity-20">
        <div className="w-px h-16 bg-[#F5F1EA]" />
        <span className="font-display text-xs tracking-[0.4em] uppercase text-[#F5F1EA] [writing-mode:vertical-rl]">
          Est. Manchester 2019
        </span>
        <div className="w-px h-16 bg-[#F5F1EA]" />
      </div>
    </section>
  );
}
