import Image from "next/image";
import Link from "next/link";
import { Clock, CalendarDays } from "lucide-react";

const categories = [
  {
    id: "cuts",
    label: "Cuts & Styles",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80",
    imageAlt: "Barber performing a skin fade",
    services: [
      {
        name: "Skin Fade",
        description:
          "Clean taper or skin fade to zero, shaped and styled. Includes wash and finishing product.",
        price: "£15",
        duration: "30 min",
        popular: true,
      },
      {
        name: "Scissor Cut",
        description:
          "Full scissor cut with layering and texturing. Great for longer styles and natural texture.",
        price: "£14",
        duration: "30 min",
        popular: false,
      },
      {
        name: "Buzz Cut",
        description:
          "All-over clipper cut to one or two lengths. Clean, sharp finish.",
        price: "£10",
        duration: "20 min",
        popular: false,
      },
      {
        name: "Kids Cut (Under 12)",
        description:
          "Patient and friendly service for children. Any style, any length. Parents welcome to stay.",
        price: "£10",
        duration: "25 min",
        popular: false,
      },
      {
        name: "Senior Cut (Over 65)",
        description:
          "Classic scissor or clipper cut for seniors. Relaxed pace, no rush.",
        price: "£10",
        duration: "30 min",
        popular: false,
      },
    ],
  },
  {
    id: "beard",
    label: "Beard & Shave",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80",
    imageAlt: "Hot towel shave in progress",
    services: [
      {
        name: "Beard Trim",
        description:
          "Shape, line-up and trim. Finished with hot towel and balm to soothe skin.",
        price: "£8",
        duration: "20 min",
        popular: false,
      },
      {
        name: "Hot Towel Shave",
        description:
          "Traditional straight razor wet shave. Hot towel preparation, premium shave cream, aftershave balm.",
        price: "£20",
        duration: "40 min",
        popular: true,
      },
      {
        name: "Beard Shape & Line-Up",
        description:
          "Precision line-up around jaw and cheeks. No bulk removal — purely definition.",
        price: "£6",
        duration: "15 min",
        popular: false,
      },
    ],
  },
  {
    id: "designs",
    label: "Designs & Patterns",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
    imageAlt: "Hair design and pattern work",
    services: [
      {
        name: "Design / Pattern",
        description:
          "Custom razor art — geometric shapes, lines, logos, tribal patterns. Consultation included.",
        price: "from £20",
        duration: "45 min",
        popular: false,
      },
      {
        name: "Complex Design",
        description:
          "Multi-element designs, portraits, or detailed artwork. Complexity determines final price.",
        price: "from £35",
        duration: "60+ min",
        popular: false,
      },
    ],
  },
  {
    id: "packages",
    label: "Packages",
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&q=80",
    imageAlt: "Full barber service package",
    services: [
      {
        name: "Full Service",
        description:
          "Skin fade or scissor cut + beard trim + wash and style. Our most popular package.",
        price: "£25",
        duration: "60 min",
        popular: true,
      },
      {
        name: "Cut & Beard",
        description:
          "Any cut combined with a beard trim and shape. Great value for the full look.",
        price: "£20",
        duration: "50 min",
        popular: false,
      },
      {
        name: "The Works",
        description:
          "Cut + hot towel shave + wash + styling. The full Sharp Cuts experience.",
        price: "£35",
        duration: "75 min",
        popular: false,
      },
    ],
  },
];

export default function PriceList() {
  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Sticky category nav */}
        <nav className="flex flex-wrap gap-2 mb-16 sticky top-16 z-30 py-3 bg-[#F5F1EA]">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="text-xs uppercase tracking-widest font-medium border border-[#1A1A1A]/20 hover:border-[#C1440E] hover:text-[#C1440E] text-[#1A1A1A]/60 px-4 py-2 transition-colors"
            >
              {cat.label}
            </a>
          ))}
        </nav>

        {/* Categories */}
        <div className="space-y-24">
          {categories.map((cat) => (
            <div key={cat.id} id={cat.id}>
              {/* Category header */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12 items-end">
                <div>
                  <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
                    {cat.label}
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] leading-none">
                    {cat.label}
                  </h2>
                </div>
                <div className="relative h-40 lg:h-48 overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    className="object-cover grayscale"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-[#1A1A1A]/30" />
                </div>
              </div>

              {/* Service rows */}
              <div className="border-t border-[#1A1A1A]/10">
                {cat.services.map((svc) => (
                  <div
                    key={svc.name}
                    className="group flex flex-col sm:flex-row sm:items-center gap-4 py-6 border-b border-[#1A1A1A]/10 hover:bg-[#1A1A1A] hover:-mx-4 hover:px-4 transition-all duration-200"
                  >
                    {/* Name + description */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-display text-xl text-[#1A1A1A] group-hover:text-[#F5F1EA] transition-colors">
                          {svc.name}
                        </h3>
                        {svc.popular && (
                          <span className="bg-[#C1440E] text-white text-[10px] uppercase tracking-widest px-2 py-0.5 shrink-0">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#1A1A1A]/60 group-hover:text-[#F5F1EA]/60 leading-relaxed transition-colors">
                        {svc.description}
                      </p>
                    </div>

                    {/* Duration + price + book */}
                    <div className="flex items-center gap-6 shrink-0">
                      <div className="flex items-center gap-1.5 text-[#1A1A1A]/40 group-hover:text-[#F5F1EA]/40 transition-colors">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-xs">{svc.duration}</span>
                      </div>
                      <span className="font-display text-2xl text-[#C1440E] min-w-[4rem] text-right">
                        {svc.price}
                      </span>
                      <Link
                        href="/book"
                        className="hidden sm:inline-flex items-center gap-1.5 border border-[#1A1A1A]/20 group-hover:border-[#C1440E] text-[#1A1A1A]/60 group-hover:text-[#C1440E] text-xs uppercase tracking-wider px-4 py-2 transition-colors"
                      >
                        <CalendarDays className="w-3.5 h-3.5" />
                        Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-16 text-xs text-[#1A1A1A]/40 leading-relaxed max-w-lg">
          Prices may vary depending on hair length, density, or complexity of
          style. Your barber will always confirm the price before starting.
          Walk-ins welcome subject to availability.
        </p>
      </div>
    </section>
  );
}
