import {
  BedDouble,
  Building,
  Building2,
  Castle,
  House,
  Landmark,
  Sailboat,
  Snowflake,
  Sparkles,
  Sun,
  Sunrise,
  Tent,
  TreePalm,
  Trees,
  Umbrella,
  Waves,
  Wheat,
  type LucideIcon,
} from "lucide-react";

// ── Category tabs ──────────────────────────────────────────────────────────
export type Category = { label: string; icon: LucideIcon };

export const CATEGORIES: Category[] = [
  { label: "Rooms", icon: BedDouble },
  { label: "Mansion", icon: Landmark },
  { label: "Countryside", icon: Trees },
  { label: "Villa", icon: Building2 },
  { label: "Tropical", icon: TreePalm },
  { label: "New", icon: Sparkles },
  { label: "Amazing pool", icon: Waves },
  { label: "Beach house", icon: Umbrella },
  { label: "Island", icon: Sunrise },
  { label: "Camping", icon: Tent },
  { label: "Apartment", icon: Building },
  { label: "House", icon: House },
  { label: "Lakefront", icon: Sailboat },
  { label: "Farm", icon: Wheat },
  { label: "Desert", icon: Sun },
  { label: "Castle", icon: Castle },
  { label: "Skiing", icon: Snowflake },
];

// ── Guest / room options — single source of truth ─────────────────────────
export const GUEST_OPTIONS = [
  "1 adult, 0 children, 1 room",
  "2 adults, 0 children, 1 room",
  "2 adults, 1 child, 1 room",
  "4 adults, 2 children, 2 rooms",
] as const;

export type GuestOption = (typeof GUEST_OPTIONS)[number];

// ── Default booking dates (always relative to today) ──────────────────────
export function getDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const fmt = (d: Date) => d.toISOString().split("T")[0];
  return { checkIn: fmt(today), checkOut: fmt(tomorrow) };
}
