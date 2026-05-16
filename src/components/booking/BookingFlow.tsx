"use client";

import { useBooking } from "@/context/BookingContext";
import BookingStepper from "./BookingStepper";
import StepService from "./steps/StepService";
import StepBarber from "./steps/StepBarber";
import StepDateTime from "./steps/StepDateTime";
import StepDetails from "./steps/StepDetails";
import StepConfirm from "./steps/StepConfirm";
import BookingConfirmed from "./BookingConfirmed";

export default function BookingFlow() {
  const { booking } = useBooking();

  if (booking.confirmed) {
    return <BookingConfirmed />;
  }

  return (
    <div className="bg-[#F5F1EA] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Stepper */}
        <div className="mb-12">
          <BookingStepper />
        </div>

        {/* Step content */}
        <div className="min-h-[500px]">
          {booking.step === 1 && <StepService />}
          {booking.step === 2 && <StepBarber />}
          {booking.step === 3 && <StepDateTime />}
          {booking.step === 4 && <StepDetails />}
          {booking.step === 5 && <StepConfirm />}
        </div>
      </div>
    </div>
  );
}
