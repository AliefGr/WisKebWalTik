import { Check, ChevronDown, MapPin } from "lucide-react";
import { LOCATIONS } from "../../../data/listings";

type Props = {
  location: string;
  open: boolean;
  onToggle: () => void;
  onSelect: (loc: string) => void;
};

// ── LocationSelect ─────────────────────────────────────────────────────────
// Custom dropdown for selecting a location. Uses a backdrop button pattern
// to close on outside click without needing a useClickOutside hook.
export default function LocationSelect({ location, open, onToggle, onSelect }: Props) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-medium text-[#5A5F6B] transition-colors hover:border-brand-300 hover:text-ink"
      >
        <MapPin size={15} strokeWidth={2} className="text-brand-700" />
        {location}
        <ChevronDown
          size={15}
          className={`text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          {/* Backdrop to close on outside click */}
          <button
            type="button"
            aria-label="Close location menu"
            className="fixed inset-0 z-20 cursor-default"
            onClick={onToggle}
          />
          <ul
            role="listbox"
            aria-label="Locations"
            className="animate-panel absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-line bg-white p-1.5 shadow-[0_20px_44px_-18px_rgba(29,29,38,0.3)]"
          >
            {LOCATIONS.map((loc) => (
              <li key={loc}>
                <button
                  type="button"
                  role="option"
                  aria-selected={loc === location}
                  onClick={() => onSelect(loc)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                    loc === location
                      ? "bg-brand-50 font-semibold text-brand-700"
                      : "text-[#3E424C] hover:bg-page"
                  }`}
                >
                  {loc}
                  {loc === location && <Check size={14} className="text-brand-600" />}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
