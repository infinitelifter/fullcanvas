"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { Content } from "@/lib/content";
import type { Locale } from "@/lib/routes";
import BookingModal from "@/components/booking-modal";

/**
 * One booking modal per page, opened from anywhere. Server-rendered sections
 * (service pages, the demo page) use <BookButton>; client sections can call
 * useBooking() directly. Keeps the modal state out of every page component.
 *
 * An optional `topic` prefills the message field (e.g. the development page
 * opens the form "with the service preselected"). The submitted fields and
 * the API contract are unchanged.
 */
const BookingContext = createContext<(topic?: string) => void>(() => {});

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({
  t,
  locale,
  children,
}: {
  t: Content;
  locale: Locale;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<string | undefined>(undefined);
  const openBooking = useCallback((nextTopic?: string) => {
    setTopic(typeof nextTopic === "string" ? nextTopic : undefined);
    setOpen(true);
  }, []);

  return (
    <BookingContext.Provider value={openBooking}>
      {children}
      <BookingModal open={open} onClose={() => setOpen(false)} t={t} lang={locale} topic={topic} />
    </BookingContext.Provider>
  );
}

export function BookButton({
  className,
  topic,
  children,
}: {
  className?: string;
  /** Prefills the form's message field when this button opens it. */
  topic?: string;
  children: ReactNode;
}) {
  const openBooking = useBooking();
  return (
    <button type="button" onClick={() => openBooking(topic)} className={className}>
      {children}
    </button>
  );
}
