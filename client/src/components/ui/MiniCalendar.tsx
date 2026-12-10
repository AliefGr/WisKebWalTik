import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { dayInfo } from "../../lib/format";

const DOW = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

type Props = {
  value: string;
  onSelect: (iso: string) => void;
};

export default function MiniCalendar({ value, onSelect }: Props) {
  const [view, setView] = useState(() => {
    const d = new Date(`${value}T00:00:00`);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const todayIso = dayInfo(new Date()).iso;
  const startOffset = (new Date(view.getFullYear(), view.getMonth(), 1).getDay() + 6) % 7;
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const isoOf = (d: number) => dayInfo(new Date(view.getFullYear(), view.getMonth(), d)).iso;

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          aria-label="Bulan sebelumnya"
          className="grid h-7 w-7 place-items-center rounded-[8px] text-muted transition-colors hover:bg-page hover:text-ink"
        >
          <ChevronLeft size={14} />
        </button>
        <p className="text-[12px] font-bold text-ink">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </p>
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          aria-label="Bulan berikutnya"
          className="grid h-7 w-7 place-items-center rounded-[8px] text-muted transition-colors hover:bg-page hover:text-ink"
        >
          <ChevronRight size={14} />
        </button>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1 text-center">
        {DOW.map((d) => (
          <span key={d} className="py-1 text-[9px] font-bold uppercase tracking-wide text-muted">
            {d}
          </span>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <span key={`empty-${i}`} />;
          const iso = isoOf(d);
          const disabled = iso < todayIso;
          const active = iso === value;
          const today = iso === todayIso;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(iso)}
              className={`h-8 rounded-full text-[11.5px] font-semibold transition-colors ${
                active
                  ? "bg-brand-600 text-white"
                  : disabled
                    ? "cursor-not-allowed text-neutral-300"
                    : today
                      ? "text-brand-700 ring-1 ring-brand-300 hover:bg-brand-50"
                      : "text-ink hover:bg-brand-50"
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

