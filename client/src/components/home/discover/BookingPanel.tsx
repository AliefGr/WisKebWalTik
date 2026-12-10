import { GUEST_OPTIONS } from "../../../constants/search";
import { useSearchStore } from "../../../store/search.store";

type Props = {
  open: boolean;
};

// ── FormField ──────────────────────────────────────────────────────────────
// Reusable label wrapper used only inside BookingPanel.
function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-white/70">
        {label}
      </span>
      {children}
    </label>
  );
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-white/30 bg-white px-3 text-[13px] text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

// ── BookingPanel ───────────────────────────────────────────────────────────
// Animated collapsible panel showing check-in/out dates and guest picker.
// Reads/writes directly from useSearchStore (same state as the search bar).
export default function BookingPanel({ open }: Props) {
  const { checkIn, checkOut, guests, setCheckIn, setCheckOut, setGuests } = useSearchStore();

  return (
    <div
      className={`grid transition-all duration-500 ease-out ${
        open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="grid gap-3 sm:grid-cols-3">
          <FormField label="Check in">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField label="Check out">
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField label="Guests">
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value as (typeof GUEST_OPTIONS)[number])}
              className={INPUT_CLASS}
            >
              {GUEST_OPTIONS.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </FormField>
        </div>
      </div>
    </div>
  );
}
