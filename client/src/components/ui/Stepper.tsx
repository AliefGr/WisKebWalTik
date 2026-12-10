import { Minus, Plus } from "lucide-react";

type Props = {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  label?: string;
};

export default function Stepper({ value, onChange, min = 0, max = 20, label }: Props) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Kurangi ${label ?? "jumlah"}`}
        className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 disabled:opacity-40"
      >
        <Minus size={13} />
      </button>
      <span className="w-8 text-center text-[14px] font-bold text-ink">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Tambah ${label ?? "jumlah"}`}
        className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 disabled:opacity-40"
      >
        <Plus size={13} />
      </button>
    </div>
  );
}
