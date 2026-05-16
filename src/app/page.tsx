import { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesGrid from "@/components/home/ServicesGrid";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import OpeningHours from "@/components/home/OpeningHours";
import LocationSection from "@/components/home/LocationSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import WhyUs from "@/components/home/WhyUs";

export const metadata: Metadata = {
  title: "Manchester's Sharpest Barbers | Sharp Cuts Manchester",
  description:
    "Sharp Cuts Manchester — skin fades, beard trims, hot towel shaves and more. Walk-ins welcome. Open Mon–Sat 9am–7pm. Book online now.",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HairSalon",
            name: "Sharp Cuts Manchester",
            description:
              "Manchester's sharpest barber shop since 2019. Skin fades, beard trims, hot towel shaves, kids cuts.",
            url: "https://sharpcutsmanchester.co.uk",
            telephone: "+441612345678",
            address: {
              "@type": "PostalAddress",
              streetAddress: "142 Cheetham Hill Road",
              addressLocality: "Manchester",
              postalCode: "M8 8PY",
              addressCountry: "GB",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",
                ],
                opens: "09:00",
                closes: "19:00",
              },
            ],
            priceRange: "£8–£25",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "127",
            },
          }),
        }}
      />
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <GalleryTeaser />
      <ReviewsSection />
      <OpeningHours />
      <LocationSection />
    </>
  );
}
