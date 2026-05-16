"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do I need to book in advance?",
    a: "Walk-ins are always welcome — just turn up and we'll get you in the chair. Booking online guarantees your slot and lets you choose your specific barber. On busy Fridays and Saturdays, we'd recommend booking ahead.",
  },
  {
    q: "How long will my appointment take?",
    a: "A standard skin fade is around 30 minutes. A full service (cut + beard + wash) is about 60 minutes. If you're getting designs or a hot towel shave, allow up to 75 minutes. We always give you an honest time estimate before we start.",
  },
  {
    q: "Are you Halal-friendly?",
    a: "Yes. Sharp Cuts is a Muslim-owned and operated barbershop. We use pork-free products throughout and maintain a Halal-friendly environment. All our barbers are aware of and respect Halal requirements.",
  },
  {
    q: "Do you cut kids' hair?",
    a: "Absolutely — under 12s get a special price of £10. Our barbers are patient and experienced with children. Parents are always welcome to stay with their child throughout the appointment.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash and all major cards (Visa, Mastercard, contactless). Apple Pay and Google Pay are also accepted. No minimum card payment.",
  },
  {
    q: "Can I bring a photo of the style I want?",
    a: "Please do — it's the best way to make sure you and your barber are on the same page. Show us on your phone, we'll let you know what's achievable based on your hair type and we'll get to work.",
  },
];

export default function ServiceFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: heading */}
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
              FAQ
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1EA] leading-none mb-6">
              Questions
              <br />
              Answered
            </h2>
            <p className="text-[#F5F1EA]/50 text-sm leading-relaxed max-w-sm">
              Can&apos;t find what you&apos;re looking for? Give us a ring on{" "}
              <a
                href="tel:+441612345678"
                className="text-[#C1440E] hover:underline"
              >
                0161 234 5678
              </a>{" "}
              or drop us a message on Instagram.
            </p>
          </div>

          {/* Right: accordion */}
          <div className="space-y-0 border-t border-white/10">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-white/10">
                <button
                  className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span
                    className={`text-sm font-medium transition-colors ${
                      open === i
                        ? "text-[#C1440E]"
                        : "text-[#F5F1EA] group-hover:text-[#C1440E]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  {open === i ? (
                    <Minus className="w-4 h-4 text-[#C1440E] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#F5F1EA]/40 group-hover:text-[#C1440E] shrink-0 transition-colors" />
                  )}
                </button>
                {open === i && (
                  <p className="text-sm text-[#F5F1EA]/60 leading-relaxed pb-5">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
