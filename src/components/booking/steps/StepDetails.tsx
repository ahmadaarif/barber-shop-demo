"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useBooking } from "@/context/BookingContext";
import { ChevronLeft } from "lucide-react";

const schema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name is too long"),
  phone: z
    .string()
    .min(10, "Enter a valid UK phone number")
    .max(15, "Enter a valid UK phone number")
    .regex(/^(\+44|0)[0-9\s]{9,14}$/, "Enter a valid UK phone number"),
});

type FormData = z.infer<typeof schema>;

export default function StepDetails() {
  const { booking, setDetails, nextStep, prevStep } = useBooking();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: booking.name,
      phone: booking.phone,
    },
  });

  const onSubmit = (data: FormData) => {
    setDetails(data.name, data.phone);
    nextStep();
  };

  return (
    <div>
      <button
        onClick={prevStep}
        className="flex items-center gap-1 text-sm text-[#1A1A1A]/50 hover:text-[#C1440E] mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back
      </button>

      <h2 className="font-display text-3xl sm:text-4xl text-[#1A1A1A] mb-2">
        Your Details
      </h2>
      <p className="text-[#1A1A1A]/50 text-sm mb-8">
        We&apos;ll only use these to confirm your booking. No spam.
      </p>

      {/* Booking summary */}
      <div className="bg-[#1A1A1A] p-5 mb-8 space-y-2">
        <p className="text-[#F5F1EA]/40 text-xs uppercase tracking-widest mb-3">Booking Summary</p>
        {[
          { label: "Service", value: booking.service?.name },
          { label: "Price", value: booking.service?.price },
          { label: "Barber", value: booking.barber?.name },
          {
            label: "Date",
            value: booking.date
              ? new Date(booking.date + "T00:00:00").toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : null,
          },
          { label: "Time", value: booking.time },
        ].map(({ label, value }) =>
          value ? (
            <div key={label} className="flex justify-between text-sm">
              <span className="text-[#F5F1EA]/50">{label}</span>
              <span className="text-[#F5F1EA] font-medium">{value}</span>
            </div>
          ) : null
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md">
        {/* Name */}
        <div>
          <label className="block text-xs uppercase tracking-wider font-medium text-[#1A1A1A] mb-2">
            Full Name
          </label>
          <input
            {...register("name")}
            type="text"
            placeholder="e.g. Mohammed Ali"
            autoComplete="name"
            className={`w-full border px-4 py-3 text-sm bg-white text-[#1A1A1A] placeholder-[#1A1A1A]/30 outline-none transition-colors focus:border-[#C1440E] ${
              errors.name ? "border-red-400" : "border-[#1A1A1A]/20"
            }`}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs uppercase tracking-wider font-medium text-[#1A1A1A] mb-2">
            Phone Number
          </label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="e.g. 07700 900 123"
            autoComplete="tel"
            className={`w-full border px-4 py-3 text-sm bg-white text-[#1A1A1A] placeholder-[#1A1A1A]/30 outline-none transition-colors focus:border-[#C1440E] ${
              errors.phone ? "border-red-400" : "border-[#1A1A1A]/20"
            }`}
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
          )}
          <p className="text-[#1A1A1A]/40 text-xs mt-1.5">
            We&apos;ll text a reminder 24 hours before your appointment.
          </p>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#C1440E] text-[#F5F1EA] font-display tracking-widest uppercase px-10 py-4 text-sm transition-colors"
        >
          Review Booking →
        </button>
      </form>
    </div>
  );
}
