"use client";

import { useBooking } from "@/context/BookingContext";
import { Check } from "lucide-react";

const steps = [
  { n: 1, label: "Service" },
  { n: 2, label: "Barber" },
  { n: 3, label: "Date & Time" },
  { n: 4, label: "Your Details" },
  { n: 5, label: "Confirm" },
];

export default function BookingStepper() {
  const { booking, goToStep } = useBooking();
  const { step } = booking;

  return (
    <div className="w-full">
      {/* Desktop stepper */}
      <div className="hidden sm:flex items-center justify-between">
        {steps.map((s, i) => {
          const done = step > s.n;
          const active = step === s.n;
          return (
            <div key={s.n} className="flex items-center flex-1 last:flex-none">
              <button
                onClick={() => done && goToStep(s.n)}
                disabled={!done}
                className="flex flex-col items-center gap-2 group"
              >
                <div
                  className={`w-8 h-8 flex items-center justify-center border-2 transition-colors text-sm font-bold ${
                    done
                      ? "border-[#C1440E] bg-[#C1440E] text-white cursor-pointer"
                      : active
                      ? "border-[#C1440E] bg-transparent text-[#C1440E]"
                      : "border-[#1A1A1A]/20 text-[#1A1A1A]/30"
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : s.n}
                </div>
                <span
                  className={`text-xs uppercase tracking-wider font-medium ${
                    active
                      ? "text-[#C1440E]"
                      : done
                      ? "text-[#1A1A1A]"
                      : "text-[#1A1A1A]/30"
                  }`}
                >
                  {s.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div
                  className={`flex-1 h-px mx-4 mb-6 transition-colors ${
                    step > s.n ? "bg-[#C1440E]" : "bg-[#1A1A1A]/10"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile stepper */}
      <div className="sm:hidden flex items-center justify-between mb-2">
        <span className="text-[#C1440E] text-xs uppercase tracking-widest font-medium">
          Step {step} of {steps.length}
        </span>
        <span className="text-[#1A1A1A] text-sm font-medium">
          {steps[step - 1]?.label}
        </span>
      </div>
      <div className="sm:hidden w-full bg-[#1A1A1A]/10 h-1">
        <div
          className="bg-[#C1440E] h-1 transition-all duration-300"
          style={{ width: `${(step / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
