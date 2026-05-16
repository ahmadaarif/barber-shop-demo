import Image from "next/image";
import Link from "next/link";

const team = [
  {
    name: "Imran",
    role: "Founder & Senior Barber",
    bio: "8 years in the chair. Trained in Manchester, specialises in skin fades and classic cuts. Runs the shop day to day.",
    img: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=600&q=80",
    speciality: "Skin Fades · Hot Towel Shaves",
  },
  {
    name: "Asif",
    role: "Barber",
    bio: "Fade specialist with a background in creative designs. The one to book if you want something bold.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    speciality: "Fades · Designs · Patterns",
  },
  {
    name: "Any Available",
    role: "Walk-in · First Free Barber",
    bio: "Can't decide? Just walk in and whoever's free will take care of you. Every barber here meets the same standard.",
    img: null,
    speciality: "All services",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">The Team</p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1EA] leading-none">
              Your Barbers
            </h2>
          </div>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-[#C1440E] text-[#F5F1EA]/70 hover:text-[#C1440E] font-display tracking-widest uppercase px-6 py-3 text-sm transition-colors self-start md:self-auto"
          >
            Book with a Specific Barber
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10">
          {team.map((member) => (
            <div key={member.name} className="bg-[#1A1A1A] group">
              {/* Photo */}
              <div className="relative aspect-[3/4] bg-[#2C2C2C] overflow-hidden">
                {member.img ? (
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-7xl text-[#F5F1EA]/10">?</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display text-2xl text-[#F5F1EA] mb-0.5">{member.name}</h3>
                <p className="text-[#C1440E] text-xs uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-[#F5F1EA]/50 text-sm leading-relaxed mb-4">{member.bio}</p>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-[#F5F1EA]/30 text-xs uppercase tracking-widest mb-1">Speciality</p>
                  <p className="text-[#F5F1EA]/70 text-sm">{member.speciality}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
