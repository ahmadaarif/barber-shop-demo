"use client";

import Link from "next/link";
import { useBooking } from "@/context/BookingContext";
import { CheckCircle, CalendarDays, MapPin, Phone } from "lucide-react";

export default function BookingConfirmed() {
  const { booking, reset } = useBooking();

  const dateDisplay = booking.date
    ? new Date(booking.date + "T00:00:00").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-[#F5F1EA]">
      <div className="max-w-lg w-full text-center">
        {/* Check icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-[#C1440E]/10 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-[#C1440E]" />
          </div>
        </div>

        <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
          You&apos;re booked in
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-4 leading-none">
          See You
          <br />
          {booking.name.split(" ")[0]}!
        </h1>
        <p className="text-[#1A1A1A]/60 text-sm leading-relaxed mb-10">
          Your booking is confirmed. We&apos;ll send a reminder to{" "}
          <span className="text-[#1A1A1A] font-medium">{booking.phone}</span> 24
          hours before.
        </p>

        {/* Booking card */}
        <div className="border border-[#1A1A1A]/10 bg-white text-left mb-8">
          <div className="bg-[#1A1A1A] px-6 py-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-xl text-[#F5F1EA] tracking-wide">
                  {booking.service?.name}
                </p>
                <p className="text-[#F5F1EA]/50 text-xs mt-1">
                  with {booking.barber?.name}
                </p>
              </div>
              <span className="font-display text-2xl text-[#C1440E]">
                {booking.service?.price}
              </span>
            </div>
          </div>

          <div className="px-6 py-5 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <CalendarDays className="w-4 h-4 text-[#C1440E] shrink-0" />
              <span className="text-[#1A1A1A]">
                {dateDisplay} at <strong>{booking.time}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#C1440E] shrink-0" />
              <span className="text-[#1A1A1A]">
                142 Cheetham Hill Road, Manchester, M8 8PY
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#C1440E] shrink-0" />
              <a href="tel:+441612345678" className="text-[#1A1A1A] hover:text-[#C1440E] transition-colors">
                0161 234 5678
              </a>
            </div>
          </div>

          <div className="border-t border-[#1A1A1A]/10 px-6 py-4 bg-[#F5F1EA]/50">
            <p className="text-xs text-[#1A1A1A]/40 leading-relaxed">
              Need to cancel or change? Call us on 0161 234 5678 at least 2
              hours before your appointment.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center border border-[#1A1A1A]/20 hover:border-[#1A1A1A] text-[#1A1A1A] font-display tracking-widest uppercase px-7 py-3.5 text-sm transition-colors"
          >
            Back to Home
          </Link>
          <button
            onClick={reset}
            className="inline-flex items-center justify-center bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-7 py-3.5 text-sm transition-colors"
          >
            Book Another
          </button>
        </div>
      </div>
    </div>
  );
}
