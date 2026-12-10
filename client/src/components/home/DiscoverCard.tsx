import { useState } from "react";
import {
  BedDouble,
  Building,
  Building2,
  CalendarDays,
  Castle,
  House,
  Landmark,
  MapPin,
  Sailboat,
  Search,
  Snowflake,
  Sparkles,
  Sun,
  Sunrise,
  Tent,
  TreePalm,
  Trees,
  Umbrella,
  Users,
  Waves,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import Toggle from "../ui/Toggle";
import { useReveal, revealClasses } from "../../lib/reveal";

type Category = { label: string; icon: LucideIcon };

const CATEGORIES: Category[] = [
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

export default function DiscoverCard() {
  const [active, setActive] = useState("Villa");
  const [booking, setBooking] = useState(false);
  const [query, setQuery] = useState("");
  const [checkIn, setCheckIn] = useState("2026-03-14");
  const [checkOut, setCheckOut] = useState("2026-03-15");
  const [guests, setGuests] = useState("2 adults, 0 children, 1 room");
  const { ref, shown } = useReveal<HTMLDivElement>(0.05);

  const nights = (() => {
    const ms = Date.parse(checkOut) - Date.parse(checkIn);
    return Number.isFinite(ms) && ms > 0 ? Math.round(ms / 86400000) : 1;
  })();

  const search = () => {
    window.dispatchEvent(new CustomEvent("landify:search", { detail: { query, checkIn, checkOut, guests } }));
    const elem = document.getElementById("properties");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={ref}
      className={`${revealClasses(shown)} rounded-[14px] border border-white/20 bg-white/10 p-4 shadow-[0_30px_70px_-32px_rgba(8,5,18,0.9)] backdrop-blur-xl sm:p-5`}
    >
      {/* category tabs + booking switch */}
      <div className="flex items-center gap-4">
        <div
          className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto scroll-smooth"
          role="tablist"
          aria-label="Property categories"
          style={{ maskImage: "linear-gradient(to right, black 90%, transparent)" }}
        >
          {CATEGORIES.map(({ label, icon: Icon }) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(label)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-300 cursor-pointer ${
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
          checked={booking}
          onChange={setBooking}
          label="Booking"
          labelClass="whitespace-nowrap text-[13px] font-semibold text-white"
        />
      </div>

      {/* booking dates panel */}
      <div
        className={`grid transition-all duration-500 ease-out ${
          booking ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-white/70">
                Check in
              </span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="h-10 w-full rounded-xl border border-white/30 bg-white px-3 text-[13px] text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-white/70">
                Check out
              </span>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="h-10 w-full rounded-xl border border-white/30 bg-white px-3 text-[13px] text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-white/70">
                Guests
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="h-10 w-full rounded-xl border border-white/30 bg-white px-3 text-[13px] text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                <option>1 adult, 0 children, 1 room</option>
                <option>2 adults, 0 children, 1 room</option>
                <option>2 adults, 1 child, 1 room</option>
                <option>4 adults, 2 children, 2 rooms</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* segmented search bar */}
      <div className="mt-4 flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_18px_44px_-20px_rgba(8,5,18,0.7)] md:flex-row md:items-stretch">
        <div className="flex flex-1 items-center gap-2.5 px-4 py-3">
          <MapPin size={17} strokeWidth={2} className="shrink-0 text-brand-600" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="City, hotel, place to go"
            aria-label="City, destination, or hotel name"
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-[#9AA0AA]"
          />
        </div>
        <div className="flex items-center gap-2 border-t border-line px-4 py-3 md:w-[290px] md:border-l md:border-t-0">
          <CalendarDays size={17} strokeWidth={2} className="shrink-0 text-brand-600" />
          <input
            type="date"
            aria-label="Check-in date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full min-w-0 bg-transparent text-[12px] text-ink outline-none"
          />
          <span className="text-[11px] text-muted">–</span>
          <input
            type="date"
            aria-label="Check-out date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full min-w-0 bg-transparent text-[12px] text-ink outline-none"
          />
          <span className="whitespace-nowrap text-[11px] font-medium text-muted">
            ({nights} night{nights > 1 ? "s" : ""})
          </span>
        </div>
        <div className="flex items-center gap-2.5 border-t border-line px-4 py-3 md:w-[230px] md:border-l md:border-t-0">
          <Users size={17} strokeWidth={2} className="shrink-0 text-brand-600" />
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            aria-label="Guests and rooms"
            className="w-full bg-transparent text-[12.5px] text-ink outline-none"
          >
            <option>1 adult, 0 children, 1 room</option>
            <option>2 adults, 0 children, 1 room</option>
            <option>2 adults, 1 child, 1 room</option>
            <option>4 adults, 2 children, 2 rooms</option>
          </select>
        </div>
        <button
          type="button"
          onClick={search}
          className="flex items-center justify-center gap-2 bg-brand-700 px-7 py-3.5 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-brand-800 md:py-0 cursor-pointer"
        >
          <Search size={17} strokeWidth={2.4} />
          <span className="md:sr-only">Search</span>
        </button>
      </div>
    </div>
  );
}
