import { ShieldCheck, Clock, Users, Scissors, Star, MapPin } from "lucide-react";

const values = [
  { icon: ShieldCheck, title: "NVQ Qualified", body: "Every barber holds NVQ Level 2 or above. Certified professionals, not apprentices." },
  { icon: Clock, title: "Walk-Ins Always Welcome", body: "No appointment needed. Turn up any time during opening hours and we'll get you sorted." },
  { icon: Users, title: "Halal-Friendly", body: "Muslim-owned and operated. Pork-free products throughout. A welcoming environment for everyone." },
  { icon: Scissors, title: "Kids Welcome", body: "Patient, experienced with children. Special prices for under 12s. Parents stay close." },
  { icon: Star, title: "4.9 on Google", body: "127 reviews and counting. We let the results speak for themselves." },
  { icon: MapPin, title: "Rooted in Manchester", body: "We live here, we work here. Serving Cheetham Hill, Longsight, Rusholme and beyond since 2019." },
];

export default function Values() {
  return (
    <section className="bg-[#F5F1EA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">What We Stand For</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#1A1A1A] leading-none">
            Why Customers
            <br />
            Keep Coming Back
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1A1A]/10">
          {values.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-[#F5F1EA] p-8 group hover:bg-[#1A1A1A] transition-colors duration-300">
              <div className="w-10 h-10 border border-[#C1440E]/40 group-hover:border-[#C1440E] flex items-center justify-center mb-6 transition-colors">
                <Icon className="w-5 h-5 text-[#C1440E]" />
              </div>
              <h3 className="font-display text-xl text-[#1A1A1A] group-hover:text-[#F5F1EA] mb-3 transition-colors">{title}</h3>
              <p className="text-sm text-[#1A1A1A]/60 group-hover:text-[#F5F1EA]/60 leading-relaxed transition-colors">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
