import { MapPin } from "lucide-react";
import { MAP_PINS } from "../../../data/listings";

type Props = {
  location: string;
  count: number;
};

// ── MapPanel ───────────────────────────────────────────────────────────────
// Decorative SVG map with animated price pins.
// Extracted from PropertiesSection to keep it focused.
export default function MapPanel({ location, count }: Props) {
  return (
    <div className="animate-panel relative mb-8 h-[240px] overflow-hidden rounded-[20px] border border-line bg-[#E9EFE4]">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect width="1200" height="260" fill="#E9EFE4" />
        <path d="M0 190 C 180 150, 300 230, 470 200 S 820 140, 1000 190 L 1200 170 L 1200 260 L 0 260 Z" fill="#CFE0EE" />
        <circle cx="220" cy="70" r="52" fill="#DBE9CF" />
        <circle cx="760" cy="60" r="70" fill="#DBE9CF" />
        <circle cx="1020" cy="90" r="46" fill="#DBE9CF" />
        <path d="M-20 120 C 200 90, 420 150, 640 110 S 1000 60, 1220 110" stroke="#ffffff" strokeWidth="10" fill="none" />
        <path d="M300 -20 C 320 80, 280 160, 330 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M640 -20 C 620 90, 680 170, 650 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M940 -20 C 960 70, 920 160, 960 280" stroke="#ffffff" strokeWidth="5" fill="none" />
        <path d="M-20 40 C 240 20, 520 60, 780 30 S 1080 20, 1220 40" stroke="#ffffff" strokeWidth="5" fill="none" />
      </svg>

      {MAP_PINS.map((pin, i) => (
        <button
          key={pin.left}
          type="button"
          style={{ left: pin.left, top: pin.top, animationDelay: `${i * 90}ms` }}
          className="animate-pin group absolute -translate-x-1/2 -translate-y-full"
          aria-label={`Property at ${pin.price}`}
        >
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand-700 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            {pin.price}
          </span>
          <MapPin
            size={26}
            strokeWidth={1.6}
            className="text-brand-700 transition-transform duration-200 group-hover:scale-110"
            fill="#0072FF"
            stroke="#ffffff"
          />
        </button>
      ))}

      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm">
        {count} stays · {location}
      </span>
    </div>
  );
}
