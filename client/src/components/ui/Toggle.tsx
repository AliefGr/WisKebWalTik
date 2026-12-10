type ToggleProps = {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  labelClass?: string;
  dark?: boolean;
};

export default function Toggle({ checked, onChange, label, labelClass, dark }: ToggleProps) {
  return (
    <label className="flex cursor-pointer select-none items-center gap-2.5">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label ?? "Toggle"}
        onClick={() => onChange(!checked)}
        className={`relative h-[22px] w-[40px] shrink-0 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ${
          checked ? (dark ? "bg-brand-500" : "bg-brand-600") : dark ? "bg-white/25" : "bg-[#E2E3EA]"
        }`}
      >
        <span
          className={`absolute top-[3px] left-[3px] h-4 w-4 rounded-full bg-white shadow-[0_1px_3px_rgba(20,16,40,0.35)] transition-transform duration-300 ${
            checked ? "translate-x-[18px]" : "translate-x-0"
          }`}
        />
      </button>
      {label && <span className={labelClass ?? "text-[13px] font-medium text-ink"}>{label}</span>}
    </label>
  );
}
