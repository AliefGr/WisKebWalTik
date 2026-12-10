type Step = { t: string; s: string };

const STEPS: Step[] = [
  { t: "Pilih Tiket", s: "Tiket & jumlah" },
  { t: "Data Pengunjung", s: "Informasi peserta" },
  { t: "Pembayaran", s: "Pilih metode pembayaran" },
  { t: "Konfirmasi", s: "Selesainya pemesanan" },
];

/** Indikator langkah checkout: done (putih + garis), active (biru), todo (abu). */
export default function CheckoutSteps({ active }: { active: number }) {
  return (
    <div className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-8 gap-y-3 px-5 py-5 lg:px-6">
        {STEPS.map((step, i) => {
          const state = i < active ? "done" : i === active ? "active" : "todo";
          return (
            <div key={step.t} className="flex items-center gap-3">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-bold transition-colors ${
                  state === "done"
                    ? "border-2 border-neutral-700 bg-white text-neutral-800"
                    : state === "active"
                      ? "bg-brand-600 text-white shadow-[0_8px_18px_-8px_rgba(0,114,255,0.8)]"
                      : "bg-neutral-100 text-neutral-400"
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <p
                  className={`whitespace-nowrap text-[13px] font-bold ${
                    state === "active" ? "text-ink" : state === "done" ? "text-ink" : "text-neutral-400"
                  }`}
                >
                  {step.t}
                </p>
                <p
                  className={`whitespace-nowrap text-[11px] ${
                    state === "active" ? "font-semibold text-brand-600" : "text-muted"
                  }`}
                >
                  {step.s}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

