import { useState } from "react";
import { Check } from "lucide-react";
import type { Addon } from "../../data/tickets";
import { formatIDR } from "../../lib/format";

type Props = {
  addon: Addon;
  checked: boolean;
  onToggle: (v: boolean) => void;
};

export default function AddonCard({ addon, checked, onToggle }: Props) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div
      className={`rounded-[12px] border p-4 transition-colors duration-300 ${
        checked ? "border-brand-600 bg-brand-50/60" : "border-line bg-white"
      }`}
    >
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onToggle(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded accent-brand-700"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold text-ink">{addon.name}</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{addon.desc}</p>
        </div>
      </label>

      <ul className="mt-3 space-y-1.5 border-l-2 border-teal/50 pl-3.5">
        {addon.points.map((p) => (
          <li key={p} className="flex gap-1.5 text-[11px] leading-relaxed text-muted">
            <Check size={12} className="mt-0.5 shrink-0 text-teal" />
            {p}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowInfo((v) => !v)}
          aria-expanded={showInfo}
          className="text-[12px] font-bold text-brand-700 hover:underline"
        >
          Info
        </button>
        <p className="text-[12.5px] font-extrabold text-ink">{formatIDR(addon.price)}/pax</p>
      </div>
      {showInfo && (
        <p className="mt-2 text-[10.5px] leading-relaxed text-muted">
          Biaya tambahan dihitung per tamu (dewasa + anak) dan dibayarkan bersamaan dengan tiket.
        </p>
      )}
    </div>
  );
}
