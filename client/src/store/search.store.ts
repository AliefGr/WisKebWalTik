import { create } from "zustand";
import { getDefaultDates, type GuestOption, GUEST_OPTIONS } from "../constants/search";

const { checkIn: defaultCheckIn, checkOut: defaultCheckOut } = getDefaultDates();

export type SearchState = {
  query: string;
  checkIn: string;
  checkOut: string;
  guests: GuestOption;
  // Actions
  setQuery: (q: string) => void;
  setCheckIn: (d: string) => void;
  setCheckOut: (d: string) => void;
  setGuests: (g: GuestOption) => void;
  triggerSearch: () => void;
  clearQuery: () => void;
};

export const useSearchStore = create<SearchState>((set) => ({
  query: "",
  checkIn: defaultCheckIn,
  checkOut: defaultCheckOut,
  guests: GUEST_OPTIONS[1], // "2 adults, 0 children, 1 room"

  setQuery: (query) => set({ query }),
  setCheckIn: (checkIn) => set({ checkIn }),
  setCheckOut: (checkOut) => set({ checkOut }),
  setGuests: (guests) => set({ guests }),
  triggerSearch: () => {
    // Scroll PropertiesSection into view — called when user hits Search
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  },
  clearQuery: () => set({ query: "" }),
}));
