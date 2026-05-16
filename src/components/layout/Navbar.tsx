"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1A1A1A] text-[#F5F1EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setOpen(false)}
          >
            <Scissors className="w-5 h-5 text-[#C1440E] group-hover:rotate-12 transition-transform" />
            <span className="font-display text-xl tracking-widest uppercase">
              Sharp Cuts
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm uppercase tracking-wider font-medium transition-colors hover:text-[#C1440E]",
                  pathname === l.href
                    ? "text-[#C1440E]"
                    : "text-[#F5F1EA]/80"
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="ml-4 bg-[#C1440E] hover:bg-[#E05A20] text-white text-sm uppercase tracking-wider font-medium px-5 py-2 transition-colors"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-[#F5F1EA]"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#1A1A1A] border-t border-white/10">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "py-3 text-base uppercase tracking-wider font-medium border-b border-white/5 transition-colors hover:text-[#C1440E]",
                  pathname === l.href ? "text-[#C1440E]" : "text-[#F5F1EA]/80"
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-4 bg-[#C1440E] hover:bg-[#E05A20] text-white text-center text-base uppercase tracking-wider font-medium px-5 py-3 transition-colors"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
