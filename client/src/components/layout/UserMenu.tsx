import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth.store";
import { useMe } from "../../hooks/use-auth";

type Props = { dark?: boolean };

export default function UserMenu({ dark }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const { data: user } = useMe();

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const displayName = user?.name || user?.email?.split("@")[0] || "User";
  const initials =
    displayName
      .split(" ")
      .map((w: string) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate("/");
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-2 transition-colors duration-200 cursor-pointer ${
          dark ? "hover:bg-white/10" : "hover:bg-page"
        }`}
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-[10px] font-extrabold text-white">
          {initials}
        </span>
        <span className={`hidden max-w-[110px] truncate text-[13px] font-semibold sm:block ${dark ? "text-white" : "text-ink"}`}>
          {displayName}
        </span>
        <ChevronDown
          size={13}
          className={`${dark ? "text-white/70" : "text-muted"} transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Menu akun"
          className="animate-panel absolute right-0 top-[calc(100%+12px)] z-50 w-[185px] border border-line bg-white py-1.5 shadow-[0_16px_34px_-22px_rgba(15,23,42,0.5)]"
        >
          <span
            aria-hidden="true"
            className="absolute -top-[7px] right-6 h-3.5 w-3.5 rotate-45 border-l border-t border-line bg-white"
          />
          <Link
            to="/account"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-[13px] font-bold text-brand-700 transition-colors hover:bg-page"
          >
            Akun Saya
          </Link>
          <Link
            to="/account?section=booking"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-page"
          >
            Pesanan Saya
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] font-medium text-ink transition-colors hover:bg-page cursor-pointer"
          >
            <LogOut size={14} className="text-muted" />
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}
