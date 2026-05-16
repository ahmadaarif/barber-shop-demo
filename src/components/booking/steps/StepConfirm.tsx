"use client";

import { useBooking } from "@/context/BookingContext";
import { ChevronLeft, CalendarDays, Clock, User, Scissors } from "lucide-react";

export default function StepConfirm() {
  const { booking, prevStep, confirm } = useBooking();

  const handleConfirm = () => {
    confirm();
  };

  const dateDisplay = booking.date
    ? new Date(booking.date + "T00:00:00").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const rows = [
    {
      icon: Scissors,
      label: "Service",
      value: `${booking.service?.name} — ${booking.service?.price}`,
    },
    {
      icon: User,
      label: "Barber",
      value: booking.barber?.name ?? "",
    },
    {
      icon: CalendarDays,
      label: "Date",
      value: dateDisplay,
    },
    {
      icon: Clock,
      label: "Time",
      value: booking.time ?? "",
    },
    {
      icon: User,
      label: "Name",
      value: booking.name,
    },
  ];

  return (
    <div>
      <button
        onClick={prevStep}
        className="flex items-center gap-1 text-sm text-[#1A1A1A]/50 hover:text-[#C1440E] mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back
      </button>

      <h2 className="font-display text-3xl sm:text-4xl text-[#1A1A1A] mb-2">
        Confirm Booking
      </h2>
      <p className="text-[#1A1A1A]/50 text-sm mb-8">
        Check your details below, then hit confirm.
      </p>

      {/* Summary card */}
      <div className="border border-[#1A1A1A]/10 mb-8 max-w-lg">
        <div className="bg-[#1A1A1A] px-6 py-4">
          <p className="font-display text-lg text-[#F5F1EA] tracking-wide">
            Sharp Cuts Manchester
          </p>
          <p className="text-[#F5F1EA]/50 text-xs mt-0.5">
            142 Cheetham Hill Road, M8 8PY
          </p>
        </div>
        <div className="divide-y divide-[#1A1A1A]/8">
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4 px-6 py-4">
              <div className="w-8 h-8 border border-[#C1440E]/30 flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-[#C1440E]" />
              </div>
              <div>
                <p className="text-[#1A1A1A]/40 text-xs uppercase tracking-wider mb-0.5">
                  {label}
                </p>
                <p className="text-[#1A1A1A] text-sm font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[#1A1A1A]/40 text-xs mb-6 max-w-sm leading-relaxed">
        By confirming you agree to our cancellation policy. We&apos;ll send a
        reminder to <span className="text-[#1A1A1A]">{booking.phone}</span> 24
        hours before your appointment.
      </p>

      <button
        onClick={handleConfirm}
        className="w-full sm:w-auto bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-10 py-4 text-sm transition-colors"
      >
        Confirm Booking
      </button>
    </div>
  );
}
