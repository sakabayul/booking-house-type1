"use client";

import { create } from "zustand";
import type { AccommodationCategory, SearchParams } from "@/types";

interface SearchStore extends SearchParams {
  setLocation: (location: string) => void;
  setCheckIn: (checkIn: string) => void;
  setCheckOut: (checkOut: string) => void;
  setGuests: (guests: number) => void;
  setCategory: (category: AccommodationCategory) => void;
  setSearch: (params: Partial<SearchParams>) => void;
  reset: () => void;
}

const initialState: SearchParams = {
  location: "",
  checkIn: "",
  checkOut: "",
  guests: 2,
  category: "all",
};

export const useSearchStore = create<SearchStore>((set) => ({
  ...initialState,
  setLocation: (location) => set({ location }),
  setCheckIn: (checkIn) => set({ checkIn }),
  setCheckOut: (checkOut) => set({ checkOut }),
  setGuests: (guests) => set({ guests }),
  setCategory: (category) => set({ category }),
  setSearch: (params) => set((state) => ({ ...state, ...params })),
  reset: () => set(initialState),
}));

interface BookingDraft {
  propertyId: string | null;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  setDraft: (draft: Partial<Omit<BookingDraft, "setDraft" | "clearDraft">>) => void;
  clearDraft: () => void;
}

export const useBookingStore = create<BookingDraft>((set) => ({
  propertyId: null,
  checkIn: "",
  checkOut: "",
  guests: 2,
  nights: 1,
  setDraft: (draft) => set((state) => ({ ...state, ...draft })),
  clearDraft: () =>
    set({ propertyId: null, checkIn: "", checkOut: "", guests: 2, nights: 1 }),
}));
