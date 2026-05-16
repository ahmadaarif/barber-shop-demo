import { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";
import ContactDetails from "@/components/contact/ContactDetails";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find Sharp Cuts Manchester at 142 Cheetham Hill Road, M8 8PY. Call 0161 234 5678 or DM us on Instagram @sharpcutsmcr.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1A1A1A] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-4">Get in Touch</p>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#F5F1EA] leading-none">
                Find
                <br />
                Us
              </h1>
            </div>
            <div className="space-y-4">
              <p className="text-[#F5F1EA]/60 text-sm leading-relaxed max-w-sm">
                Walk in any time Mon–Sat. Book online to guarantee your slot.
                Questions? Call or DM us on Instagram.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 bg-[#C1440E] hover:bg-[#E05A20] text-white font-display tracking-widest uppercase px-7 py-3.5 text-sm transition-colors"
                >
                  <CalendarDays className="w-4 h-4" />
                  Book Online
                </Link>
                <a
                  href="tel:+441612345678"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#C1440E] text-[#F5F1EA] hover:text-[#C1440E] font-display tracking-widest uppercase px-7 py-3.5 text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  0161 234 5678
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactDetails />
    </>
  );
}
