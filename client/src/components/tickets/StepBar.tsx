import { Check } from "lucide-react";
import Logo from "../ui/Logo";

const STEPS = ["Pesan", "Bayar", "E-Tiket"];

export default function StepBar({ active }: { active: number }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-5 lg:px-6">
        <Logo />
        <ol className="flex items-center gap-2" aria-label="Langkah pemesanan">
          {STEPS.map((s, i) => {
            const state = i < active ? "done" : i === active ? "current" : "todo";
            return (
              <li key={s} className="flex items-center gap-2">
                {i > 0 && (
                  <span className="h-px w-4 bg-line sm:w-6" aria-hidden="true" />
                )}
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold ${
                    state === "done"
                      ? "bg-brand-700 text-white"
                      : state === "current"
                        ? "border-2 border-brand-700 text-brand-700"
                        : "bg-neutral-100 text-neutral-400"
                  }`}
                >
                  {state === "done" ? <Check size={11} /> : i + 1}
                </span>
                <span
                  className={`hidden text-[12px] font-semibold sm:inline ${
                    state === "todo" ? "text-neutral-400" : "text-ink"
                  }`}
                >
                  {s}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </header>
  );
}
