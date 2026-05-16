import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Bilal A.",
    time: "2 weeks ago",
    rating: 5,
    text: "Best barber in Manchester, no question. Imran did my skin fade perfectly — exactly what I showed him. Will not go anywhere else.",
  },
  {
    name: "Jayed M.",
    time: "1 month ago",
    rating: 5,
    text: "Took my son here for his first proper cut. The lads were so patient with him. He won't stop showing his friends the fade.",
  },
  {
    name: "Daniel O.",
    time: "3 weeks ago",
    rating: 5,
    text: "Hot towel shave was unreal. Felt like a new man walking out. Straight razor, hot towels, the whole thing. Genuinely relaxing.",
  },
  {
    name: "Asad K.",
    time: "1 week ago",
    rating: 5,
    text: "Walked in on a Saturday, no appointment. In and out in 40 minutes with a proper cut. Staff are sound, prices are fair.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[#C1440E] text-xs uppercase tracking-widest font-medium mb-3">
              Google Reviews
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1EA] leading-none">
              What Manchester
              <br />
              Is Saying
            </h2>
          </div>
          {/* Rating summary */}
          <div className="flex items-center gap-4">
            <span className="font-display text-6xl text-[#F5F1EA]">4.9</span>
            <div>
              <div className="flex mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C1440E] text-[#C1440E]" />
                ))}
              </div>
              <p className="text-[#F5F1EA]/50 text-sm">127 Google reviews</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {reviews.map((review) => (
            <div key={review.name} className="bg-[#1A1A1A] p-6 flex flex-col gap-4">
              <Quote className="w-6 h-6 text-[#C1440E] opacity-60" />
              <p className="text-[#F5F1EA]/70 text-sm leading-relaxed flex-1">
                &ldquo;{review.text}&rdquo;
              </p>
              <div>
                <div className="flex mb-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C1440E] text-[#C1440E]" />
                  ))}
                </div>
                <p className="font-medium text-[#F5F1EA] text-sm">{review.name}</p>
                <p className="text-[#F5F1EA]/30 text-xs">{review.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-[#C1440E] text-[#F5F1EA]/70 hover:text-[#C1440E] text-sm uppercase tracking-wider px-6 py-3 transition-colors"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
