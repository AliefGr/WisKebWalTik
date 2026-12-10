import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

type PasswordInputProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export default function PasswordInput({
  value,
  onChange,
  error,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label
        htmlFor="password"
        className="mb-1.5 block text-[11px] font-semibold text-ink"
      >
        Password
      </label>

      <div className="relative">
        <Lock
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          id="password"
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Your password"
          className="h-10 w-full rounded-lg border border-transparent bg-[#EDEFF3] pl-9 pr-10 text-[12.5px] text-ink outline-none transition placeholder:text-[#9AA0AA] focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
        />

        <button
          type="button"
          onClick={() => setShowPassword((value) => !value)}
          aria-label={
            showPassword
              ? "Hide password"
              : "Show password"
          }
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-ink"
        >
          {showPassword ? (
            <EyeOff size={15} />
          ) : (
            <Eye size={15} />
          )}
        </button>
      </div>

      {error && (
        <p className="mt-1 text-[11px] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
