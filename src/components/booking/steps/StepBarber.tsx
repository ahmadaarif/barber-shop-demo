"use client";

import Image from "next/image";
import { useBooking, Barber } from "@/context/BookingContext";
import { Check, ChevronLeft } from "lucide-react";

const barbers: Barber[] = [
  {
    id: "any",
    name: "Any Available",
    role: "First available barber",
  },
  {
    id: "imran",
    name: "Imran",
    role: "Senior Barber · 8 years exp.",
  },
  {
    id: "asif",
    name: "Asif",
    role: "Barber · Fade specialist",
  },
];

const barberImages: Record<string, string> = {
  imran: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=400&q=80",
  asif: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
};

export default function StepBarber() {
  const { booking, setBarber, nextStep, prevStep } = useBooking();

  const handleSelect = (barber: Barber) => {
    setBarber(barber);
    nextStep();
  };

  return (
    <div>
      <button
        onClick={prevStep}
        className="flex items-center gap-1 text-sm text-[#1A1A1A]/50 hover:text-[#C1440E] mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back
      </button>

      <h2 className="font-display text-3xl sm:text-4xl text-[#1A1A1A] mb-2">
        Choose a Barber
      </h2>
      <p className="text-[#1A1A1A]/50 text-sm mb-8">
        Pick a specific barber or let us assign whoever&apos;s free.
      </p>

      {/* Selected service reminder */}
      {booking.service && (
        <div className="flex items-center justify-between bg-[#1A1A1A] px-5 py-3 mb-8">
          <span className="text-[#F5F1EA]/60 text-sm">{booking.service.name}</span>
          <span className="font-display text-lg text-[#C1440E]">{booking.service.price}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {barbers.map((b) => {
          const selected = booking.barber?.id === b.id;
          const hasPhoto = b.id !== "any";
          return (
            <button
              key={b.id}
              onClick={() => handleSelect(b)}
              className={`relative text-left border-2 transition-all duration-200 overflow-hidden group ${
                selected
                  ? "border-[#C1440E]"
                  : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30"
              }`}
            >
              {/* Photo or placeholder */}
              <div className="relative aspect-[3/2] bg-[#2C2C2C]">
                {hasPhoto ? (
                  <Image
                    src={barberImages[b.id]}
                    alt={b.name}
                    fill
                    className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-300"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-5xl text-[#F5F1EA]/20">?</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
              </div>

              {/* Info */}
              <div className="p-4 bg-[#F5F1EA]">
                <h3 className="font-display text-lg text-[#1A1A1A]">{b.name}</h3>
                <p className="text-xs text-[#1A1A1A]/50 mt-0.5">{b.role}</p>
              </div>

              {/* Selected check */}
              {selected && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-[#C1440E] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
