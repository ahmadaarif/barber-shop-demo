import Image from "next/image";

export default function FounderStory() {
  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=800&q=80"
                alt="Imran, founder of Sharp Cuts Manchester"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 to-transparent" />
            </div>
            {/* Overlay badge */}
            <div className="absolute bottom-6 left-6 bg-[#C1440E] px-5 py-3">
              <p className="font-display text-white text-sm tracking-widest uppercase">Est. 2019</p>
              <p className="text-white/70 text-xs mt-0.5">Cheetham Hill, Manchester</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">Our Story</p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#1A1A1A] leading-none mb-8">
              Born in
              <br />
              Manchester.
              <br />
              Built for
              <br />
              Manchester.
            </h2>
            <div className="space-y-5 text-sm text-[#1A1A1A]/70 leading-relaxed max-w-md">
              <p>
                Sharp Cuts started in 2019 with one chair, one barber, and a
                simple idea: Manchester deserved a barber shop that felt like
                home. Not a franchise. Not a chain. A proper local shop run by
                people who actually live here.
              </p>
              <p>
                Imran trained for five years before opening the doors on
                Cheetham Hill Road. He wanted somewhere his community could walk
                in, sit down, and leave looking their best — without the
                attitude or the inflated prices.
              </p>
              <p>
                We&apos;re Muslim-owned and Halal-friendly. We use pork-free
                products. We welcome kids, seniors, and everyone in between.
                Walk-ins are always welcome, no awkward waits, no attitude.
              </p>
              <p>
                Five years on, we&apos;ve got two chairs, three barbers, and
                customers who&apos;ve been coming since day one. That&apos;s the
                only metric that matters.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
