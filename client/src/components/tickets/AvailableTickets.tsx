import { useState } from "react";
import { BadgeCheck, ChevronDown } from "lucide-react";
import { PRODUCT, type TicketOption } from "../../data/tickets";
import { formatIDR, type DayInfo } from "../../lib/format";
import TicketCalendar from "./TicketCalendar";

type Props = {
  date: DayInfo;
  onSelectDate: (d: DayInfo) => void;
  onPick: (opt: TicketOption) => void;
};

export default function AvailableTickets({ date, onSelectDate, onPick }: Props) {
  const [openDetail, setOpenDetail] = useState<string | null>(null);

  return (
    <section className="rounded-[14px] border border-line bg-white p-5">
      <h2 className="font-display text-[19px] font-bold tracking-tight text-ink">Tiket yang Tersedia</h2>
      <div className="mt-4">
        <TicketCalendar selected={date.iso} onSelect={onSelectDate} />
      </div>

      <div className="mt-5 space-y-4">
        {PRODUCT.options.map((opt) => {
          const open = openDetail === opt.id;
          return (
            <article
              key={opt.id}
              className="flex flex-col gap-4 rounded-[12px] border border-line p-5 transition-colors duration-300 hover:border-brand-300 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[15px] font-bold text-ink">{opt.name}</h3>
                <button
                  type="button"
                  onClick={() => setOpenDetail(open ? null : opt.id)}
                  aria-expanded={open}
                  className="mt-1 flex items-center gap-1 text-[12.5px] font-bold text-brand-700 hover:underline"
                >
                  Detail
                  <ChevronDown size={13} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                </button>
                {open && <p className="mt-2 max-w-xl text-[12px] leading-relaxed text-muted">{opt.note}</p>}
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-page px-3 py-1 text-[10.5px] font-semibold text-ink">
                  <BadgeCheck size={13} fill="#E2EEFD" stroke="#0072FF" />
                  Best Price Guarantee
                </span>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                <p>
                  <span className="font-display text-[19px] font-extrabold text-flame">{formatIDR(opt.price)}</span>
                  <span className="ml-2 text-[12px] text-neutral-400 line-through">{formatIDR(opt.oldPrice)}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onPick(opt)}
                  className="rounded-full bg-brand-700 px-7 py-2.5 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-[0_12px_26px_-12px_rgba(0,78,173,0.8)]"
                >
                  Pilih Tiket
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
