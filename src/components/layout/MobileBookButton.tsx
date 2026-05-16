"use client";

import Link from "next/link";
import { CalendarDays } from "lucide-react";

export default function MobileBookButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#C1440E] safe-area-pb">
      <Link
        href="/book"
        className="flex items-center justify-center gap-2 w-full py-4 text-white font-display text-base tracking-widest uppercase"
      >
        <CalendarDays className="w-5 h-5" />
        Book Your Cut
      </Link>
    </div>
  );
}
