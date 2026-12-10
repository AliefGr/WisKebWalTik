import type { ReactNode } from "react";
import { CalendarDays, Ticket, X } from "lucide-react";
import type { OrderState } from "../../lib/order";
import { PRODUCT } from "../../data/tickets";

type Props = {
  order: OrderState;
  children?: ReactNode;
};

export default function OrderSummaryCard({ order, children }: Props) {
  const paxLabel = [
    order.adult > 0 && `Dewasa: ${order.adult}`,
    order.child > 0 && `Anak: ${order.child}`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-white shadow-sm">
      <div className="flex items-center gap-2.5 bg-gradient-to-r from-brand-700 to-brand-500 px-5 py-4 text-white">
        <Ticket size={18} />
        <div>
          <p className="font-display text-[14px] font-bold">Ringkasan pesanan</p>
          <p className="text-[11px] text-white/80">No. Pesanan {order.orderNo}</p>
        </div>
      </div>

      <div className="flex gap-3 border-b border-line px-5 py-4">
        <img src={PRODUCT.img} alt="" className="h-12 w-16 shrink-0 rounded-[8px] object-cover" />
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-bold text-ink">{order.productName}</p>
          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted">{order.option.name}</p>
        </div>
      </div>

      <div className="space-y-2.5 bg-brand-50/60 px-5 py-4 text-[12px]">
        <div className="flex justify-between gap-3">
          <span className="text-muted">Tanggal Kunjungan</span>
          <span className="font-semibold text-ink">{order.dateLabel}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-muted">Jumlah Tamu</span>
          <span className="font-semibold text-ink">{paxLabel || "—"}</span>
        </div>
      </div>

      <div className="space-y-1.5 px-5 py-4 text-[11.5px]">
        <p className="flex items-center gap-2 text-ink">
          <CalendarDays size={13} className="shrink-0 text-brand-700" />
          Berlaku pada {order.dateLabel}
        </p>
        {order.option.rules.map((r) => (
          <p key={r} className="flex items-center gap-2 text-muted">
            <X size={12} className="shrink-0 text-accent-500" />
            {r}
          </p>
        ))}
        <a href="#/ticket" className="text-[11px] font-medium text-brand-700 hover:underline">
          Untuk info lengkap tentang tiket ini, lihat di sini.
        </a>
      </div>

      {children}
    </div>
  );
}
