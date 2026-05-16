"use client";

import { useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30",
];

// Fake some slots as unavailable
const UNAVAILABLE: Record<string, string[]> = {
  "0": ["09:00", "09:30", "11:00", "14:00", "16:30"],
  "1": ["10:00", "12:00", "13:30", "17:00"],
  "2": ["09:30", "11:30", "15:00", "18:00"],
  "3": ["09:00", "14:30", "16:00"],
  "4": ["10:30", "12:30", "15:30", "17:30"],
  "5": ["11:00", "13:00", "14:00", "18:30"],
};

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return { firstDay: firstDay === 0 ? 6 : firstDay - 1, daysInMonth };
}

function formatDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return { year: y, month: m - 1, day: d };
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

export default function StepDateTime() {
  const { booking, setDate, setTime, nextStep, prevStep } = useBooking();

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const { firstDay, daysInMonth } = getMonthDays(viewYear, viewMonth);

  const selectedDate = booking.date ? parseDate(booking.date) : null;

  const handlePrevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const handleNextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    d.setHours(0, 0, 0, 0);
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return d < t;
  };
  const isSunday = (day: number) => new Date(viewYear, viewMonth, day).getDay() === 0;

  const handleDayClick = (day: number) => {
    if (isPast(day) || isSunday(day)) return;
    setDate(formatDate(viewYear, viewMonth, day));
  };

  const handleTimeClick = (slot: string) => {
    const dayOfWeek = booking.date
      ? String(new Date(booking.date).getDay())
      : "0";
    const unavail = UNAVAILABLE[dayOfWeek] ?? [];
    if (unavail.includes(slot)) return;
    setTime(slot);
    nextStep();
  };

  const getSlotStatus = (slot: string) => {
    if (!booking.date) return "disabled";
    const dayOfWeek = String(new Date(booking.date).getDay());
    const unavail = UNAVAILABLE[dayOfWeek] ?? [];
    return unavail.includes(slot) ? "taken" : "available";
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
        Pick a Date &amp; Time
      </h2>
      <p className="text-[#1A1A1A]/50 text-sm mb-8">
        We&apos;re open Monday–Saturday, 9am–7pm. Closed Sundays.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div className="border border-[#1A1A1A]/10">
          {/* Month nav */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#1A1A1A]/10">
            <button onClick={handlePrevMonth} className="p-1 hover:text-[#C1440E] transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-display text-lg tracking-wide">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button onClick={handleNextMonth} className="p-1 hover:text-[#C1440E] transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-[#1A1A1A]/10">
            {DAYS.map((d) => (
              <div key={d} className="py-2 text-center text-[10px] uppercase tracking-wider text-[#1A1A1A]/40 font-medium">
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 p-2 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const past = isPast(day);
              const sun = isSunday(day);
              const dateStr = formatDate(viewYear, viewMonth, day);
              const isSelected =
                selectedDate?.year === viewYear &&
                selectedDate?.month === viewMonth &&
                selectedDate?.day === day;

              return (
                <button
                  key={day}
                  disabled={past || sun}
                  onClick={() => handleDayClick(day)}
                  className={`aspect-square flex items-center justify-center text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-[#C1440E] text-white"
                      : past || sun
                      ? "text-[#1A1A1A]/20 cursor-not-allowed"
                      : "hover:bg-[#C1440E]/10 hover:text-[#C1440E] text-[#1A1A1A]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        <div>
          <h3 className="font-display text-lg text-[#1A1A1A] mb-4">
            {booking.date
              ? `Available slots — ${new Date(booking.date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}`
              : "Select a date first"}
          </h3>

          {booking.date ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => {
                const status = getSlotStatus(slot);
                const selected = booking.time === slot;
                return (
                  <button
                    key={slot}
                    disabled={status === "taken"}
                    onClick={() => handleTimeClick(slot)}
                    className={`py-3 text-sm font-medium border transition-colors ${
                      selected
                        ? "bg-[#C1440E] border-[#C1440E] text-white"
                        : status === "taken"
                        ? "border-[#1A1A1A]/10 text-[#1A1A1A]/20 cursor-not-allowed line-through"
                        : "border-[#1A1A1A]/15 text-[#1A1A1A] hover:border-[#C1440E] hover:text-[#C1440E]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="border border-dashed border-[#1A1A1A]/15 flex items-center justify-center h-48">
              <p className="text-[#1A1A1A]/30 text-sm">← Pick a date on the calendar</p>
            </div>
          )}

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 border border-[#1A1A1A]/15" />
              <span className="text-xs text-[#1A1A1A]/40">Available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#C1440E]" />
              <span className="text-xs text-[#1A1A1A]/40">Selected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 border border-[#1A1A1A]/10 bg-[#1A1A1A]/5" />
              <span className="text-xs text-[#1A1A1A]/40">Taken</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
