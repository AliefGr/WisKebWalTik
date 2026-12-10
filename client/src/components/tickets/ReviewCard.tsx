import { MoreHorizontal, Star } from "lucide-react";
import type { Review } from "../../data/prambanan";

function Stars({ size = 11 }: { size?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={size} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
      ))}
    </span>
  );
}

/** Card ringkas ulasan (grid "Ulasan Pengunjung"). */
export function ReviewCard({ r }: { r: Review }) {
  return (
    <div className="rounded-[10px] border border-line bg-white p-4">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-[10px] font-extrabold text-brand-700">
          {r.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] font-bold text-ink">{r.name}</p>
          <p className="text-[10.5px] text-muted">{r.ago.replace("Dibeli ", "")}</p>
        </div>
        <MoreHorizontal size={15} className="shrink-0 text-muted" />
      </div>
      <p className="mt-2.5 text-[11.5px] leading-relaxed text-secondary-700">{r.text}</p>
      <p className="mt-2.5">
        <Stars />
      </p>
    </div>
  );
}

/** Baris ulasan untuk daftar panjang (modal "Semua Ulasan"). */
export function ReviewRow({ r }: { r: Review }) {
  return (
    <div className="py-3.5 first:pt-0">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-[10px] font-extrabold text-brand-700">
          {r.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] font-bold text-ink">{r.name}</p>
          <p className="text-[10.5px] text-muted">{r.ago}</p>
        </div>
        <span className="flex items-center gap-1 text-[11px] font-bold text-ink">
          <Star size={11} className="text-star" fill="#F59E0B" stroke="#F59E0B" />
          {r.rating}
        </span>
      </div>
      <p className="mt-2 text-[12px] leading-relaxed text-secondary-700">{r.text}</p>
    </div>
  );
}

