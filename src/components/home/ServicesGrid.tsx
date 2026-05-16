import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    name: "Skin Fade",
    price: "£15",
    description: "Clean taper or skin fade, styled to perfection.",
    icon: "✂",
    popular: true,
  },
  {
    name: "Beard Trim",
    price: "£8",
    description: "Shape, line-up and trim with hot towel finish.",
    icon: "🪒",
    popular: false,
  },
  {
    name: "Hot Towel Shave",
    price: "£20",
    description: "Traditional wet shave with warm towels and premium balm.",
    icon: "💈",
    popular: false,
  },
  {
    name: "Kids Cut",
    price: "£10",
    description: "Under 12s. Patient, experienced barbers.",
    icon: "⭐",
    popular: false,
  },
  {
    name: "Designs & Patterns",
    price: "from £20",
    description: "Custom razor art — geometric, tribal, freestyle.",
    icon: "🎨",
    popular: false,
  },
  {
    name: "Full Service",
    price: "£25",
    description: "Cut + beard trim + wash. The full package.",
    icon: "👑",
    popular: true,
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
              Our Services
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#1A1A1A] leading-none">
              Prices &amp;
              <br />
              Services
            </h2>
          </div>
          <p className="text-[#1A1A1A]/60 max-w-xs text-sm leading-relaxed">
            All prices include a consultation. Walk-ins welcome — appointments
            guarantee your slot.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[#1A1A1A]/10">
          {services.map((service) => (
            <div
              key={service.name}
              className="relative p-8 border-b border-r border-[#1A1A1A]/10 group hover:bg-[#1A1A1A] transition-colors duration-300"
            >
              {service.popular && (
                <span className="absolute top-4 right-4 bg-[#C1440E] text-white text-[10px] uppercase tracking-widest px-2 py-0.5 font-medium">
                  Popular
                </span>
              )}
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="font-display text-2xl text-[#1A1A1A] group-hover:text-[#F5F1EA] mb-2 transition-colors">
                {service.name}
              </h3>
              <p className="text-[#1A1A1A]/60 group-hover:text-[#F5F1EA]/60 text-sm leading-relaxed mb-5 transition-colors">
                {service.description}
              </p>
              <span className="font-display text-3xl text-[#C1440E]">
                {service.price}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex items-center gap-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-wider font-medium text-[#1A1A1A] hover:text-[#C1440E] transition-colors group"
          >
            Full price list
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center justify-center bg-[#1A1A1A] hover:bg-[#C1440E] text-[#F5F1EA] font-display tracking-widest uppercase px-7 py-3.5 text-sm transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}
