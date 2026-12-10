import { LayoutGrid, List } from "lucide-react";

export type ViewMode = "grid" | "list";

type Props = {
  view: ViewMode;
  onChange: (v: ViewMode) => void;
};

const VIEWS: { mode: ViewMode; label: string; Icon: typeof LayoutGrid }[] = [
  { mode: "grid", label: "Grid view", Icon: LayoutGrid },
  { mode: "list", label: "List view", Icon: List },
];

// ── ViewSwitch ─────────────────────────────────────────────────────────────
// Pill-shaped toggle between grid and list layout.
// Fully controlled via props — zero internal state.
export default function ViewSwitch({ view, onChange }: Props) {
  return (
    <div
      className="flex items-center gap-1 rounded-full border border-line bg-white p-1"
      role="group"
      aria-label="Layout view"
    >
      {VIEWS.map(({ mode, label, Icon }) => (
        <button
          key={mode}
          type="button"
          onClick={() => onChange(mode)}
          aria-pressed={view === mode}
          title={label}
          className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 ${
            view === mode
              ? "bg-brand-600 text-white shadow-[0_4px_10px_-3px_rgba(0,114,255,0.55)]"
              : "text-muted hover:bg-page hover:text-ink"
          }`}
        >
          <Icon size={15} />
        </button>
      ))}
    </div>
  );
}
