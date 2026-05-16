import { ShieldCheck, Clock, Users, Scissors } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Qualified Barbers",
    body: "Every barber is NVQ Level 2+ certified. No apprentices on your head.",
  },
  {
    icon: Clock,
    title: "Walk-Ins Welcome",
    body: "No appointment? No problem. Turn up and we'll get you in the chair.",
  },
  {
    icon: Users,
    title: "Halal-Friendly",
    body: "Muslim-owned and operated. Pork-free products. Halal environment.",
  },
  {
    icon: Scissors,
    title: "Kids Welcome",
    body: "Patient, friendly barbers. Special price for under 12s. Parents stay close.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
              Why Sharp Cuts
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1EA] leading-none">
              What Makes
              <br />
              Us Different
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-[#1A1A1A] p-8 group hover:bg-[#C1440E] transition-colors duration-300"
            >
              <div className="w-10 h-10 border border-[#C1440E] group-hover:border-white flex items-center justify-center mb-6 transition-colors">
                <Icon className="w-5 h-5 text-[#C1440E] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-xl text-[#F5F1EA] mb-3">
                {title}
              </h3>
              <p className="text-[#F5F1EA]/50 group-hover:text-white/80 text-sm leading-relaxed transition-colors">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
