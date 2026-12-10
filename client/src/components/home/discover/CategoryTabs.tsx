import { useState } from "react";
import Toggle from "../../ui/Toggle";
import type { Category } from "../../../constants/search";

type Props = {
  categories: Category[];
  bookingOpen: boolean;
  onBookingToggle: (open: boolean) => void;
};

// ── CategoryTabs ───────────────────────────────────────────────────────────
// Horizontally-scrolling tab strip + Booking toggle.
// bookingOpen is lifted to DiscoverCard so BookingPanel can share it.
export default function CategoryTabs({ categories, bookingOpen, onBookingToggle }: Props) {
  const [active, setActive] = useState(categories[3]?.label ?? "");

  return (
    <div className="flex items-center gap-4">
      {/* Scrollable category pills */}
      <div
        className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto scroll-smooth"
        role="tablist"
        aria-label="Property categories"
        style={{ maskImage: "linear-gradient(to right, black 90%, transparent)" }}
      >
        {categories.map(({ label, icon: Icon }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(label)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-white text-brand-800 shadow-[0_12px_26px_-12px_rgba(0,0,0,0.65)]"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={17} strokeWidth={1.9} />
              {label}
            </button>
          );
        })}
      </div>

      <Toggle
        dark
        checked={bookingOpen}
        onChange={onBookingToggle}
        label="Booking"
        labelClass="whitespace-nowrap text-[13px] font-semibold text-white"
      />
    </div>
  );
}
