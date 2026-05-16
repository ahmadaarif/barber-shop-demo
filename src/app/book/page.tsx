import { Metadata } from "next";
import { BookingProvider } from "@/context/BookingContext";
import BookingFlow from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Book Online",
  description:
    "Book your haircut online at Sharp Cuts Manchester. Choose your service, barber, date and time. Walk-ins also welcome.",
};

export default function BookPage() {
  return (
    <BookingProvider>
      <BookingFlow />
    </BookingProvider>
  );
}
