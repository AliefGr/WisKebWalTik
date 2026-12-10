import { useMemo, useRef } from "react";
import { CalendarDays, ChevronRight } from "lucide-react";
import { dayInfo, type DayInfo } from "../../lib/format";

type Props = {
  selected: string;
  onSelect: (d: DayInfo) => void;
};

export default function TicketCalendar({ selected, onSelect }: Props) {
  const days = useMemo(() => {
    const out: DayInfo[] = [];
    for (let i = 0; i < 8; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      out.push(dayInfo(d));
    }
    return out;
  }, []);

  const scroller = useRef<HTMLDivElement>(null);
  const scroll = () => scroller.current?.scrollBy({ left: 280, behavior: "smooth" });

  return (
    <div className="relative">
      <div ref={scroller} className="no-scrollbar flex items-stretch gap-2 overflow-x-auto scroll-smooth pr-10">
        <button
          type="button"
          className="flex w-[92px] shrink-0 flex-col items-center justify-center gap-1 rounded-[10px] border border-line bg-white px-2 text-[11px] font-bold text-brand-700 transition-colors hover:border-brand-400"
        >
          <CalendarDays size={16} className="text-brand-700" />
          Lihat Kalender
        </button>
        {days.map((d, i) => {
          const active = d.iso === selected;
          return (
            <button
              key={d.iso}
              type="button"
              onClick={() => onSelect(d)}
              aria-pressed={active}
              className={`flex w-[72px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] border px-1 py-2 transition-all duration-200 ${
                active
                  ? "border-brand-600 bg-brand-50 text-brand-700 shadow-[0_6px_14px_-8px_rgba(0,114,255,0.7)]"
                  : "border-line bg-white text-ink hover:border-brand-300"
              }`}
            >
              <span className={`text-[10.5px] font-medium ${active ? "text-brand-700" : "text-muted"}`}>
                {i === 0 ? "Hari Ini" : d.label}
              </span>
              <span className="text-[11.5px] font-bold">
                {d.day} {d.month}
              </span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={scroll}
        aria-label="Lihat tanggal lain"
        className="absolute right-0 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:text-brand-700"
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );
}
