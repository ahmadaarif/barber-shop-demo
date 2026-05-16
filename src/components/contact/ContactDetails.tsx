import { MapPin, Phone, Clock } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
    </svg>
  );
}

const hours = [
  { day: "Monday",    hours: "09:00 – 19:00", closed: false },
  { day: "Tuesday",   hours: "09:00 – 19:00", closed: false },
  { day: "Wednesday", hours: "09:00 – 19:00", closed: false },
  { day: "Thursday",  hours: "09:00 – 19:00", closed: false },
  { day: "Friday",    hours: "09:00 – 19:00", closed: false },
  { day: "Saturday",  hours: "09:00 – 19:00", closed: false },
  { day: "Sunday",    hours: "Closed",         closed: true  },
];

export default function ContactDetails() {
  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Map placeholder */}
          <div className="lg:col-span-2 relative min-h-[400px] bg-[#1A1A1A] overflow-hidden group">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
              <div className="w-16 h-16 border-2 border-[#C1440E] flex items-center justify-center">
                <MapPin className="w-8 h-8 text-[#C1440E]" />
              </div>
              <div className="text-center">
                <p className="font-display text-xl text-[#F5F1EA] tracking-wider">Sharp Cuts Manchester</p>
                <p className="text-[#F5F1EA]/50 text-sm mt-1">142 Cheetham Hill Road, M8 8PY</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 bg-[#C1440E] hover:bg-[#E05A20] text-white text-sm uppercase tracking-wider px-6 py-2.5 transition-colors font-medium"
              >
                Open in Google Maps
              </a>
            </div>
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={`h${i}`} className="absolute left-0 right-0 border-t border-[#F5F1EA]" style={{ top: `${(i + 1) * 10}%` }} />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={`v${i}`} className="absolute top-0 bottom-0 border-l border-[#F5F1EA]" style={{ left: `${(i + 1) * 12.5}%` }} />
              ))}
            </div>
          </div>

          {/* Details column */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-[#C1440E]/30 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#C1440E]" />
              </div>
              <div>
                <p className="font-medium text-[#1A1A1A] text-sm mb-1">Address</p>
                <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">
                  142 Cheetham Hill Road<br />Manchester, M8 8PY
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-[#C1440E]/30 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#C1440E]" />
              </div>
              <div>
                <p className="font-medium text-[#1A1A1A] text-sm mb-1">Phone</p>
                <a href="tel:+441612345678" className="text-[#1A1A1A]/60 hover:text-[#C1440E] text-sm transition-colors">
                  0161 234 5678
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-[#C1440E]/30 flex items-center justify-center shrink-0">
                <InstagramIcon className="w-5 h-5 text-[#C1440E]" />
              </div>
              <div>
                <p className="font-medium text-[#1A1A1A] text-sm mb-1">Instagram</p>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#1A1A1A]/60 hover:text-[#C1440E] text-sm transition-colors">
                  @sharpcutsmcr
                </a>
                <p className="text-[#1A1A1A]/40 text-xs mt-0.5">DM us for enquiries</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-[#C1440E]/30 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#C1440E]" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[#1A1A1A] text-sm mb-3">Opening Hours</p>
                <div className="space-y-1.5">
                  {hours.map(({ day, hours: h, closed }) => (
                    <div key={day} className="flex justify-between text-xs">
                      <span className="text-[#1A1A1A]/60">{day}</span>
                      <span className={closed ? "text-[#C1440E]" : "text-[#1A1A1A]"}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Areas */}
            <div>
              <p className="text-xs uppercase tracking-widest text-[#1A1A1A]/40 mb-3">Serving</p>
              <div className="flex flex-wrap gap-2">
                {["Cheetham Hill", "Longsight", "Rusholme", "Oldham", "Bolton", "City Centre"].map((a) => (
                  <span key={a} className="border border-[#1A1A1A]/15 text-[#1A1A1A]/50 text-xs px-3 py-1">{a}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
