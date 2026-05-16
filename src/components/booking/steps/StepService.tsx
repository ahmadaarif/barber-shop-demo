"use client";

import { useBooking, Service } from "@/context/BookingContext";
import { Check } from "lucide-react";

const services: Service[] = [
  { id: "skin-fade", name: "Skin Fade", price: "£15", duration: "30 min" },
  { id: "scissor-cut", name: "Scissor Cut", price: "£14", duration: "30 min" },
  { id: "buzz-cut", name: "Buzz Cut", price: "£10", duration: "20 min" },
  { id: "beard-trim", name: "Beard Trim", price: "£8", duration: "20 min" },
  { id: "hot-towel-shave", name: "Hot Towel Shave", price: "£20", duration: "40 min" },
  { id: "kids-cut", name: "Kids Cut (Under 12)", price: "£10", duration: "25 min" },
  { id: "design", name: "Design / Pattern", price: "from £20", duration: "45 min" },
  { id: "full-service", name: "Full Service", price: "£25", duration: "60 min" },
  { id: "cut-and-beard", name: "Cut & Beard", price: "£20", duration: "50 min" },
  { id: "the-works", name: "The Works", price: "£35", duration: "75 min" },
];

const popular = ["skin-fade", "full-service", "hot-towel-shave"];

export default function StepService() {
  const { booking, setService, nextStep } = useBooking();

  const handleSelect = (svc: Service) => {
    setService(svc);
    nextStep();
  };

  return (
    <div>
      <h2 className="font-display text-3xl sm:text-4xl text-[#1A1A1A] mb-2">
        Choose a Service
      </h2>
      <p className="text-[#1A1A1A]/50 text-sm mb-8">
        Select the service you want to book.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-l border-[#1A1A1A]/10">
        {services.map((svc) => {
          const selected = booking.service?.id === svc.id;
          const isPopular = popular.includes(svc.id);
          return (
            <button
              key={svc.id}
              onClick={() => handleSelect(svc)}
              className={`relative text-left p-6 border-b border-r border-[#1A1A1A]/10 transition-all duration-200 group ${
                selected
                  ? "bg-[#1A1A1A]"
                  : "hover:bg-[#1A1A1A]/5"
              }`}
            >
              {isPopular && (
                <span className="absolute top-3 right-3 bg-[#C1440E] text-white text-[10px] uppercase tracking-widest px-2 py-0.5">
                  Popular
                </span>
              )}
              {selected && (
                <div className="absolute top-3 right-3 w-5 h-5 bg-[#C1440E] flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              <h3
                className={`font-display text-lg mb-1 transition-colors ${
                  selected ? "text-[#F5F1EA]" : "text-[#1A1A1A] group-hover:text-[#1A1A1A]"
                }`}
              >
                {svc.name}
              </h3>
              <div className="flex items-center justify-end mt-3">
                <span className="font-display text-2xl text-[#C1440E]">
                  {svc.price}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
