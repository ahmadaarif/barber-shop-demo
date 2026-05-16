"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Service = {
  id: string;
  name: string;
  price: string;
  duration: string;
};

export type Barber = {
  id: string;
  name: string;
  role: string;
};

export type BookingState = {
  service: Service | null;
  barber: Barber | null;
  date: string | null;      // "YYYY-MM-DD"
  time: string | null;      // "HH:MM"
  name: string;
  phone: string;
  step: number;
  confirmed: boolean;
};

type BookingContextType = {
  booking: BookingState;
  setService: (s: Service) => void;
  setBarber: (b: Barber) => void;
  setDate: (d: string) => void;
  setTime: (t: string) => void;
  setDetails: (name: string, phone: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (n: number) => void;
  confirm: () => void;
  reset: () => void;
};

const initial: BookingState = {
  service: null,
  barber: null,
  date: null,
  time: null,
  name: "",
  phone: "",
  step: 1,
  confirmed: false,
};

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(initial);

  const setService = (service: Service) =>
    setBooking((b) => ({ ...b, service }));

  const setBarber = (barber: Barber) =>
    setBooking((b) => ({ ...b, barber }));

  const setDate = (date: string) =>
    setBooking((b) => ({ ...b, date, time: null }));

  const setTime = (time: string) =>
    setBooking((b) => ({ ...b, time }));

  const setDetails = (name: string, phone: string) =>
    setBooking((b) => ({ ...b, name, phone }));

  const nextStep = () =>
    setBooking((b) => ({ ...b, step: Math.min(b.step + 1, 5) }));

  const prevStep = () =>
    setBooking((b) => ({ ...b, step: Math.max(b.step - 1, 1) }));

  const goToStep = (n: number) =>
    setBooking((b) => ({ ...b, step: n }));

  const confirm = () =>
    setBooking((b) => ({ ...b, confirmed: true }));

  const reset = () => setBooking(initial);

  return (
    <BookingContext.Provider
      value={{ booking, setService, setBarber, setDate, setTime, setDetails, nextStep, prevStep, goToStep, confirm, reset }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
