import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";

export default function ServiceCTA() {
  return (
    <section className="relative bg-[#F5F1EA] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#1A1A1A] overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1200&q=80"
              alt="Barber shop interior"
              fill
              className="object-cover opacity-15"
              sizes="100vw"
            />
          </div>

          <div className="relative z-10 px-8 py-14 md:px-16 md:py-20">
            <div className="max-w-2xl">
              <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">
                Ready?
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1EA] leading-none mb-6">
                Let&apos;s Get
                <br />
                You Sorted
              </h2>
              <p className="text-[#F5F1EA]/60 text-sm leading-relaxed mb-10 max-w-md">
                Book online in under 60 seconds — pick your service, your
                barber, your time. Or just walk in.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-8 py-4 text-sm transition-colors"
                >
                  <CalendarDays className="w-5 h-5" />
                  Book Online — Free
                </Link>
                <a
                  href="tel:+441612345678"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#C1440E] text-[#F5F1EA] hover:text-[#C1440E] font-display tracking-widest uppercase px-8 py-4 text-sm transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
