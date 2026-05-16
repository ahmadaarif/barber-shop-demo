import { Metadata } from "next";
import ServiceHero from "@/components/services/ServiceHero";
import PriceList from "@/components/services/PriceList";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

export const metadata: Metadata = {
  title: "Services & Prices",
  description:
    "Full price list for Sharp Cuts Manchester. Skin fades from £15, beard trims £8, hot towel shaves £20, kids cuts £10, designs from £20. Walk-ins welcome.",
};

export default function ServicesPage() {
  return (
    <>
      <ServiceHero />
      <PriceList />
      <ServiceFAQ />
      <ServiceCTA />
    </>
  );
}
