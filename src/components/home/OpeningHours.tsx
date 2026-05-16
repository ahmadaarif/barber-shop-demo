import Link from "next/link";
import { CalendarDays } from "lucide-react";

const hours = [
  { day: "Monday", open: "09:00", close: "19:00", closed: false },
  { day: "Tuesday", open: "09:00", close: "19:00", closed: false },
  { day: "Wednesday", open: "09:00", close: "19:00", closed: false },
  { day: "Thursday", open: "09:00", close: "19:00", closed: false },
  { day: "Friday", open: "09:00", close: "19:00", closed: false },
  { day: "Saturday", open: "09:00", close: "19:00", closed: false },
  { day: "Sunday", open: null, close: null, closed: true },
];

function getCurrentDay() {
  return new Date().toLocaleDateString("en-GB", { weekday: "long" });
}

export default function OpeningHours() {
  const today = getCurrentDay();

  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: hours */}
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
              We&apos;re Open
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#1A1A1A] leading-none mb-10">
              Opening
              <br />
              Hours
            </h2>

            <div className="space-y-0 border-t border-[#1A1A1A]/10">
              {hours.map(({ day, open, close, closed }) => {
                const isToday = day === today;
                return (
                  <div
                    key={day}
                    className={`flex items-center justify-between py-4 border-b border-[#1A1A1A]/10 ${
                      isToday ? "bg-[#1A1A1A] -mx-3 px-3" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isToday && (
                        <span className="w-1.5 h-1.5 bg-[#C1440E] rounded-full" />
                      )}
                      <span
                        className={`text-sm font-medium ${
                          isToday
                            ? "text-[#F5F1EA]"
                            : "text-[#1A1A1A]"
                        }`}
                      >
                        {day}
                        {isToday && (
                          <span className="ml-2 text-[10px] uppercase tracking-widest text-[#C1440E]">
                            Today
                          </span>
                        )}
                      </span>
                    </div>
                    <span
                      className={`text-sm ${
                        closed
                          ? "text-[#C1440E]"
                          : isToday
                          ? "text-[#F5F1EA]"
                          : "text-[#1A1A1A]/70"
                      }`}
                    >
                      {closed ? "Closed" : `${open} – ${close}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: CTA panel */}
          <div className="bg-[#1A1A1A] p-10 md:p-14">
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">
              No Wait, Just Walk In
            </p>
            <h3 className="font-display text-4xl sm:text-5xl text-[#F5F1EA] leading-none mb-6">
              Ready for
              <br />
              Your Best
              <br />
              Cut Ever?
            </h3>
            <p className="text-[#F5F1EA]/60 text-sm leading-relaxed mb-8">
              Walk-ins are always welcome but booking online guarantees your
              slot with your preferred barber — Imran, Asif, or anyone who&apos;s
              free.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-8 py-4 text-sm transition-colors w-full sm:w-auto justify-center"
            >
              <CalendarDays className="w-5 h-5" />
              Book Online — Free
            </Link>
            <p className="text-[#F5F1EA]/30 text-xs mt-4">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
