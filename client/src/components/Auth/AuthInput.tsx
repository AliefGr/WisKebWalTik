import type { LucideIcon } from "lucide-react";

type AuthInputProps = {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon: LucideIcon;
  error?: string;
  className?: string;
};

export default function AuthInput({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  error,
  className = "",
}: AuthInputProps) {
  const inputClass =
    "h-10 w-full rounded-lg border border-transparent bg-[#EDEFF3] pl-9 pr-3 text-[12.5px] text-ink outline-none transition placeholder:text-[#9AA0AA] focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100";

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[11px] font-semibold text-ink"
      >
        {label}
      </label>

      <div className="relative">
        <Icon
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${inputClass} ${className}`}
        />
      </div>

      {error && (
        <p className="mt-1 text-[11px] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
