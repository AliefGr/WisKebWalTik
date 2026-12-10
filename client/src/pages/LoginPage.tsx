import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  CircleCheck,
  Cloud,
  Fingerprint,
  Info,
  KeyRound,
  Loader2,
  Smartphone,
  ShieldCheck,
  X,
  Lock,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/ui/Logo";
import { useSendOtp, useVerifyOtp, useCompleteRegister, useLogin, useGoogleAuth } from "../hooks/use-auth";

declare global {
  interface Window {
    google?: any;
  }
}

type Step = "entry" | "identity" | "details" | "classic";
type Mode = "signin" | "register";
type ModalKind = "none" | "otp" | "passkey";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function maskEmail(e: string) {
  const at = e.indexOf("@");
  if (at <= 0) return e;
  const local = e.slice(0, at);
  const domain = e.slice(at);
  const dots = " ".repeat(Math.max(4, local.length - 3));
  return `${local[0]}${dots}${local.slice(-2)}${domain}`;
}

function maskPhone(p: string) {
  const d = p.replace(/\D/g, "");
  return `+62 ${" ".repeat(Math.max(4, d.length - 3))}${d.slice(-3) || "   "}`;
}

/* ---------- brand marks (hand-drawn, on-brand) ---------- */

function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.3-.4-3.5z"
      />
    </svg>
  );
}

function AppleMark({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 384 512" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
      />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <text x="12" y="17.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">
        f
      </text>
    </svg>
  );
}

function XMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#111111" />
      <text x="12" y="17" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">
        X
      </text>
    </svg>
  );
}

function FlagID() {
  return (
    <span className="inline-flex h-[13px] w-[19px] shrink-0 overflow-hidden rounded-[2px] border border-line shadow-sm" aria-hidden="true">
      <span className="block h-1/2 w-full bg-[#C8102E]" />
      <span className="block h-1/2 w-full bg-white" />
    </span>
  );
}

function Terms({ verb }: { verb: string }) {
  return (
    <p className="mt-6 text-center text-[10.5px] leading-relaxed text-muted">
      {verb}, you agree to Lawet's{" "}
      <a href="#/terms" className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-800">
        Privacy Policy
      </a>{" "}
      and{" "}
      <a href="#/terms" className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-800">
        Terms &amp; Conditions
      </a>
      .
    </p>
  );
}

function CardHead({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className="grid h-8 w-8 place-items-center rounded-full text-ink transition-colors hover:bg-page"
      >
        <ArrowLeft size={17} />
      </button>
      <h1 className="font-display text-[17px] font-bold tracking-tight text-ink">{title}</h1>
    </div>
  );
}

function SuccessIllustration() {
  return (
    <svg viewBox="0 0 220 160" className="mx-auto h-40 w-52" aria-hidden="true">
      <defs>
        <linearGradient id="keyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3D94FF" />
          <stop offset="1" stopColor="#004EAD" />
        </linearGradient>
      </defs>
      <ellipse cx="112" cy="92" rx="92" ry="56" fill="#E2EEFD" />
      <ellipse cx="112" cy="118" rx="70" ry="20" fill="#CFE5FD" opacity="0.7" />
      <rect x="88" y="66" width="64" height="48" rx="5" fill="#FFFFFF" stroke="#BBD8FB" strokeWidth="2" />
      <polygon points="80,68 120,36 160,68" fill="#0060D6" />
      <rect x="112" y="86" width="18" height="28" rx="2.5" fill="#85BCFF" />
      <circle cx="127.5" cy="100" r="1.6" fill="#004EAD" />
      <rect x="97" y="76" width="12" height="12" rx="2" fill="#E2EEFD" stroke="#BBD8FB" />
      <rect x="133" y="76" width="12" height="12" rx="2" fill="#E2EEFD" stroke="#BBD8FB" />
      <circle cx="52" cy="82" r="17" fill="url(#keyGrad)" />
      <circle cx="52" cy="82" r="7" fill="#F4F0FA" />
      <rect x="62" y="76" width="38" height="11" rx="5.5" fill="url(#keyGrad)" />
      <rect x="88" y="85" width="6" height="9" rx="2" fill="url(#keyGrad)" />
      <rect x="78" y="85" width="6" height="7" rx="2" fill="url(#keyGrad)" />
      <circle cx="42" cy="42" r="4" fill="#F6B23A" />
      <circle cx="178" cy="52" r="4" fill="#1FA796" />
      <circle cx="196" cy="86" r="3" fill="#F6B23A" />
      <rect x="150" y="28" width="7" height="7" rx="1.5" fill="#3D94FF" transform="rotate(24 150 28)" />
      <rect x="60" y="24" width="6" height="6" rx="1.5" fill="#F6B23A" transform="rotate(-18 60 24)" />
      <rect x="28" y="66" width="6" height="6" rx="1.5" fill="#1FA796" transform="rotate(30 28 66)" />
      <path d="M112 14l2.4 5.4L120 22l-5.6 2.6L112 30l-2.4-5.4L104 22l5.6-2.6z" fill="#F6B23A" />
      <path d="M188 116l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#3D94FF" />
      <path d="M76 118l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z" fill="#1FA796" opacity="0.8" />
    </svg>
  );
}

/* ---------- page ---------- */

export default function LoginPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>("signin");
  const [step, setStep] = useState<Step>("entry");
  const [stage, setStage] = useState<"form" | "success">("form");
  const [modal, setModal] = useState<ModalKind>("none");

  // API mutations
  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtp();
  const completeRegisterMutation = useCompleteRegister();
  const loginMutation = useLogin();
  const googleAuthMutation = useGoogleAuth();

  // identity step
  const [idValue, setIdValue] = useState("");
  const [idError, setIdError] = useState<string | null>(null);

  // otp
  const [sentTo, setSentTo] = useState<{ kind: "phone" | "email"; raw: string; masked: string } | null>(null);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [otpBusy, setOtpBusy] = useState(false);
  const [otpNote, setOtpNote] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // details step (register)
  const [tempToken, setTempToken] = useState("");
  const [name, setName] = useState("");
  const [dPhone, setDPhone] = useState("");
  const [dEmail, setDEmail] = useState("");
  const [dErrors, setDErrors] = useState<{ name?: string; phone?: string; email?: string; general?: string }>({});

  // Classic password login state
  const [cEmail, setCEmail] = useState("");
  const [cPassword, setCPassword] = useState("");
  const [cError, setCError] = useState<string | null>(null);

  // success
  const [count, setCount] = useState(5);

  // Google GSI button ref
  const googleBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stage !== "success") return;
    setCount(5);
    const iv = window.setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          window.clearInterval(iv);
          navigate("/");
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => window.clearInterval(iv);
  }, [stage, navigate]);

  useEffect(() => {
    if (modal === "otp") window.setTimeout(() => otpRefs.current[0]?.focus(), 60);
  }, [modal]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const finishAs = (displayName?: string) => {
    if (displayName) setName((n) => n || displayName);
    setModal("none");
    setStage("success");
  };

  // Client ID Google — HARUS sama persis dengan GOOGLE_CLIENT_ID di server/.env.
  const GOOGLE_CLIENT_ID =
    import.meta.env.VITE_GOOGLE_CLIENT_ID || "706018741781-n5fc73sic4qc10vpe6910573ghsgt1v0.apps.googleusercontent.com";

  // Setup Google Identity Services — initialize() dipanggil SEKALI di sini saja.
  // (Dulu dipanggil 2x: di effect + di tiap klik, sehingga muncul warning
  // "initialize() is called multiple times" dan hanya instance terakhir yang dipakai.)
  // PENTING: origin FE (mis. http://localhost:5173) HARUS terdaftar di
  // Google Cloud Console > Credentials > OAuth client > Authorized JavaScript origins.
  // Kalau belum, Google menolak dengan 403 "The given origin is not allowed
  // for the given client ID" dan login tidak akan pernah berhasil.
  useEffect(() => {
    const handleCredential = (response: { credential?: string }) => {
      if (response.credential) {
        googleAuthMutation.mutate(response.credential, {
          onSuccess: (res) => {
            finishAs(res.data?.name || res.user?.name || "Member");
          },
          onError: (err: any) => {
            setIdError(err.message || "Gagal masuk menggunakan akun Google.");
          },
        });
      }
    };

    const setupGoogle = () => {
      if (typeof window !== "undefined" && window.google?.accounts?.id) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredential,
        });

        if (googleBtnRef.current) {
          window.google.accounts.id.renderButton(googleBtnRef.current, {
            type: "standard",
            theme: "outline",
            size: "large",
            text: "continue_with",
            shape: "rectangular",
            logo_alignment: "left",
            width: "360",
          });
        }
      }
    };

    if (typeof window !== "undefined" && window.google?.accounts?.id) {
      setupGoogle();
    } else {
      const interval = setInterval(() => {
        if (typeof window !== "undefined" && window.google?.accounts?.id) {
          clearInterval(interval);
          setupGoogle();
        }
      }, 300);
      return () => clearInterval(interval);
    }

    return () => {
      window.google?.accounts?.id?.cancel();
    };
  }, []);

  const handleGoogleLogin = () => {
    setIdError(null);

    if (typeof window !== "undefined" && window.google?.accounts?.id) {
      // JANGAN initialize() lagi di sini — cukup prompt().
      // Kalau Google menolak prompt (not displayed / skipped — biasanya karena
      // origin belum diizinkan), fallback ke tombol GSI tersembunyi.
      window.google.accounts.id.prompt((notification: any) => {
        if (notification?.isNotDisplayed?.() || notification?.isSkippedMoment?.()) {
          const hiddenBtn = googleBtnRef.current?.querySelector("div[role=button]") as HTMLElement;
          if (hiddenBtn) {
            hiddenBtn.click();
          } else {
            setIdError(
              "Login Google ditolak oleh Google (origin tidak diizinkan). Daftarkan http://localhost:5173 di Google Cloud Console > Credentials > Authorized JavaScript origins untuk Client ID ini."
            );
          }
        }
      });
    } else {
      setIdError("Layanan Google Sign-In sedang dimuat, silakan coba beberapa saat lagi.");
    }
  };

  const continueIdentity = (e: FormEvent) => {
    e.preventDefault();
    const v = idValue.trim();
    const isEmail = v.includes("@");
    if (isEmail && !EMAIL_RE.test(v)) {
      setIdError("Masukkan alamat email yang valid.");
      return;
    }
    if (!isEmail && v.replace(/\D/g, "").length < 9) {
      setIdError("Masukkan nomor telepon yang valid (minimal 9 digit).");
      return;
    }
    setIdError(null);
    const kind = isEmail ? "email" : "phone";
    const masked = isEmail ? maskEmail(v) : maskPhone(v);

    sendOtpMutation.mutate(
      { identifier: v, type: kind },
      {
        onSuccess: () => {
          setSentTo({ kind, raw: v, masked });
          setOtp(Array(6).fill(""));
          setOtpNote(null);
          setOtpError(null);
          setResendCooldown(60);
          setModal("otp");
        },
        onError: (err: any) => {
          setIdError(err.message || "Gagal mengirim kode OTP. Silakan coba lagi.");
        },
      }
    );
  };

  const handleResendOtp = () => {
    if (!sentTo || resendCooldown > 0) return;
    sendOtpMutation.mutate(
      { identifier: sentTo.raw, type: sentTo.kind },
      {
        onSuccess: () => {
          setOtp(Array(6).fill(""));
          setOtpError(null);
          setOtpNote("Kode OTP baru telah dikirim.");
          setResendCooldown(60);
          otpRefs.current[0]?.focus();
        },
        onError: (err: any) => {
          setOtpError(err.message || "Gagal mengirim ulang OTP.");
        },
      }
    );
  };

  const verifyOtp = (codeToVerify?: string) => {
    if (otpBusy || !sentTo) return;
    const code = codeToVerify || otp.join("");
    if (code.length !== 6) {
      setOtpError("Silakan masukkan 6 digit kode OTP.");
      return;
    }

    setOtpBusy(true);
    setOtpError(null);

    verifyOtpMutation.mutate(
      { identifier: sentTo.raw, otp: code },
      {
        onSuccess: (res) => {
          setOtpBusy(false);
          if (res.isNewUser) {
            setTempToken(res.tempToken || "");
            if (sentTo.kind === "email") {
              setDEmail(sentTo.raw);
              setDPhone("");
            } else {
              setDPhone(sentTo.raw.replace(/\D/g, ""));
              setDEmail("");
            }
            setModal("none");
            setStep("details");
          } else {
            finishAs(res.user?.name || "Member");
          }
        },
        onError: (err: any) => {
          setOtpBusy(false);
          setOtpError(err.message || "Kode OTP tidak valid atau sudah kadaluarsa.");
        },
      }
    );
  };

  const onOtpChange = (i: number, val: string) => {
    const d = val.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = d;
    setOtp(next);
    if (d && i < 5) otpRefs.current[i + 1]?.focus();
    if (next.every((char) => char !== "")) verifyOtp(next.join(""));
  };

  const onOtpKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };

  const onOtpPaste = (e: React.ClipboardEvent) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6).split("");
    if (digits.length === 0) return;
    e.preventDefault();
    const next = Array(6).fill("").map((_, i) => digits[i] ?? "");
    setOtp(next);
    if (next.every((char) => char !== "")) {
      verifyOtp(next.join(""));
    } else {
      otpRefs.current[Math.min(digits.length, 5)]?.focus();
    }
  };

  const submitDetails = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof dErrors = {};
    if (name.trim().length < 2) next.name = "Nama minimal 2 karakter.";

    // Phone: wajib jika registrasi via telepon, opsional jika via email
    if (sentTo?.kind === "phone") {
      if (dPhone.replace(/\D/g, "").length < 9) {
        next.phone = "Masukkan nomor telepon yang valid (minimal 9 digit).";
      }
    } else if (dPhone.trim() && dPhone.replace(/\D/g, "").length < 9) {
      next.phone = "Masukkan nomor telepon yang valid (minimal 9 digit).";
    }

    // Email: wajib jika registrasi via email, opsional jika via telepon
    if (sentTo?.kind === "email") {
      if (!EMAIL_RE.test(dEmail)) {
        next.email = "Masukkan alamat email yang valid.";
      }
    } else if (dEmail.trim() && !EMAIL_RE.test(dEmail)) {
      next.email = "Masukkan alamat email yang valid.";
    }

    setDErrors(next);
    if (Object.keys(next).length > 0) return;

    completeRegisterMutation.mutate(
      {
        tempToken,
        name: name.trim(),
        phone: dPhone.trim() || undefined,
        email: dEmail.trim() || undefined,
      },
      {
        onSuccess: () => {
          setModal("passkey");
        },
        onError: (err: any) => {
          setDErrors({ general: err.message || "Gagal menyelesaikan pendaftaran." });
        },
      }
    );
  };

  const handleClassicLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!cEmail || !cPassword) {
      setCError("Email dan password wajib diisi.");
      return;
    }
    setCError(null);
    loginMutation.mutate(
      { email: cEmail, password: cPassword },
      {
        onSuccess: (res) => {
          finishAs(res.data?.name || res.user?.name || "Member");
        },
        onError: (err: any) => {
          setCError(err.message || "Email atau password salah.");
        },
      }
    );
  };

  const dEmailValid = EMAIL_RE.test(dEmail);

  /* ---------- success stage ---------- */
  if (stage === "success") {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F0F7FE] px-5">
        <div aria-hidden="true" className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-brand-200/50 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#DBEAFB]/70 blur-3xl" />
        <div className="animate-panel relative w-full max-w-md text-center">
          <SuccessIllustration />
          <h1 className="mt-2 font-display text-[24px] font-extrabold tracking-tight text-ink">
            Selamat Datang di Lawet!
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
            Akun Anda telah siap. Temukan wisata dan akomodasi terbaik di Kebumen
            {name ? `, ${name.split(" ")[0]}` : ""}.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-7 h-11 w-full rounded-[10px] bg-brand-700 text-[13.5px] font-bold text-white transition-all duration-300 hover:bg-brand-800 hover:shadow-[0_14px_30px_-12px_rgba(0,78,173,0.6)]"
          >
            Mulai Jelajahi Wisata Kebumen
          </button>
          <p className="mt-6 text-[11.5px] text-muted">
            Anda akan dialihkan otomatis dalam <span className="font-semibold text-ink">{count}</span> detik.
          </p>
        </div>
      </div>
    );
  }

  /* ---------- form stages ---------- */
  const cardShell = (children: ReactNode) => (
    <div className="animate-panel rounded-[14px] border border-line bg-white p-6 shadow-[0_36px_80px_-42px_rgba(30,20,58,0.45)] sm:p-7">
      {children}
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F6F7F9] px-4 py-10 sm:py-14">
      <div aria-hidden="true" className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-200/55 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 top-1/3 h-[480px] w-[480px] rounded-full bg-[#DBEAFB]/80 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 left-1/3 h-[380px] w-[380px] rounded-full bg-brand-100/70 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[480px] flex-col items-center">
        {/* brand */}
        <div className="text-center">
          <Logo className="justify-center" imgClassName="h-9 sm:h-10" />
          <p className="mt-2 text-[11.5px] font-medium tracking-wide text-muted">Search • Book • Stay</p>
        </div>

        <div className="mt-7 w-full">
          {step === "entry" && (
            cardShell(
              <>
                {/* Google Sign In main button */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={googleAuthMutation.isPending}
                  className="group flex w-full items-center gap-3 rounded-[10px] bg-brand-700 p-3 pr-2 text-left transition-all duration-300 hover:bg-brand-800 disabled:opacity-75"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                    {googleAuthMutation.isPending ? (
                      <Loader2 size={18} className="animate-spin text-brand-700" />
                    ) : (
                      <GoogleMark size={18} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-bold text-white">
                      {googleAuthMutation.isPending ? "Menghubungkan ke Google..." : "Masuk dengan Google"}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-[11px] text-white/75">
                      <span className="truncate">Login cepat &amp; aman dalam 1 klik</span>
                    </span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white/10 text-white transition-transform group-hover:translate-x-0.5">
                    ➔
                  </span>
                </button>

                {/* Hidden container for Google GSI fallback rendering */}
                <div ref={googleBtnRef} className="hidden" aria-hidden="true" />

                {idError && (
                  <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-red-50 p-2.5 text-[11.5px] text-red-600">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{idError}</span>
                  </div>
                )}

                {/* phone or email button */}
                <button
                  type="button"
                  onClick={() => {
                    setStep("identity");
                    setIdError(null);
                  }}
                  className="mt-3 flex h-13 w-full items-center justify-center gap-2.5 rounded-[10px] border border-line bg-white py-3.5 text-[13.5px] font-semibold text-ink transition-all duration-300 hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800"
                >
                  <Smartphone size={16} strokeWidth={2} className="text-muted" />
                  Lanjut dengan Nomor HP atau Email
                </button>

                {/* divider */}
                <div className="mt-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-line" />
                  <span className="text-[11px] font-medium text-muted">Atau masuk dengan</span>
                  <span className="h-px flex-1 bg-line" />
                </div>

                {/* socials */}
                <div className="mt-5 flex items-center justify-center gap-3">
                  {[
                    { label: "Google", icon: <GoogleMark size={18} />, action: handleGoogleLogin },
                    { label: "Apple", icon: <AppleMark size={17} />, action: () => alert("Apple Sign In segera hadir.") },
                    { label: "Facebook", icon: <FacebookMark />, action: () => alert("Facebook Sign In segera hadir.") },
                    { label: "X", icon: <XMark />, action: () => alert("X Sign In segera hadir.") },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={s.action}
                      disabled={googleAuthMutation.isPending}
                      aria-label={`Continue with ${s.label}`}
                      className="grid h-11 w-11 place-items-center rounded-[10px] border border-line bg-white text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md disabled:opacity-50"
                    >
                      {s.icon}
                    </button>
                  ))}
                </div>

                <div className="mt-5 text-center">
                  <button
                    type="button"
                    onClick={() => setStep("classic")}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted hover:text-brand-700"
                  >
                    <Lock size={13} />
                    Masuk dengan email &amp; password
                  </button>
                </div>

                <p className="mt-6 text-center text-[11.5px] text-muted">
                  {mode === "signin" ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
                  <button
                    type="button"
                    onClick={() => setMode((m) => (m === "signin" ? "register" : "signin"))}
                    className="font-bold text-brand-700 transition-colors hover:text-brand-800 hover:underline"
                  >
                    {mode === "signin" ? "Daftar sekarang" : "Masuk"}
                  </button>
                </p>

                <Terms verb="Dengan melanjutkan" />
              </>,
            )
          )}

          {step === "identity" && (
            cardShell(
              <form onSubmit={continueIdentity} noValidate>
                <CardHead title="Masukkan Nomor HP atau Email" onBack={() => setStep("entry")} />
                <div
                  className={`mt-5 rounded-[10px] border bg-white px-4 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100 ${
                    idError ? "border-red-300" : "border-line"
                  }`}
                >
                  <input
                    type="text"
                    value={idValue}
                    autoFocus
                    onChange={(e) => setIdValue(e.target.value)}
                    placeholder="Contoh: 08123456789 atau nama@email.com"
                    aria-label="Nomor telepon atau email"
                    className="h-12 w-full bg-transparent text-[13.5px] text-ink outline-none placeholder:text-[#A6ABB5]"
                  />
                </div>
                {idError && <p className="mt-1.5 text-[11px] text-red-500">{idError}</p>}
                <button
                  type="submit"
                  disabled={sendOtpMutation.isPending || !idValue.trim()}
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-700 text-[13.5px] font-bold text-white transition-all duration-300 hover:bg-brand-800 hover:shadow-[0_14px_30px_-12px_rgba(0,78,173,0.6)] disabled:opacity-50"
                >
                  {sendOtpMutation.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Mengirim OTP...
                    </>
                  ) : (
                    "Kirim Kode Verifikasi"
                  )}
                </button>
                <Terms verb="Dengan melanjutkan" />
              </form>,
            )
          )}

          {step === "details" && (
            cardShell(
              <form onSubmit={submitDetails} noValidate>
                <CardHead title="Lengkapi Profil Anda" onBack={() => setStep("identity")} />

                <div className="mt-5 flex gap-2.5 rounded-[10px] border border-brand-100 bg-brand-50 p-3">
                  <Info size={15} className="mt-0.5 shrink-0 text-brand-600" />
                  <p className="text-[11.5px] leading-relaxed text-[#314353]">
                    Satu akun Lawet dapat digunakan untuk pemesanan tiket wisata dan akomodasi di Kebumen.
                  </p>
                </div>

                {dErrors.general && (
                  <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-red-50 p-2.5 text-[11.5px] text-red-600">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{dErrors.general}</span>
                  </div>
                )}

                <div className="mt-5">
                  <div
                    className={`rounded-[10px] border bg-white px-3 pt-1.5 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100 ${
                      dErrors.name ? "border-red-300" : "border-line"
                    }`}
                  >
                    <label htmlFor="reg-name" className="block text-[10.5px] font-medium text-muted">
                      Nama Lengkap*
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      autoFocus
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama lengkap Anda"
                      className="w-full bg-transparent py-1 text-[13px] text-ink outline-none placeholder:text-[#A6ABB5]"
                    />
                  </div>
                  {dErrors.name ? (
                    <p className="mt-1 text-[10.5px] text-red-500">{dErrors.name}</p>
                  ) : (
                    <p className="mt-1 text-[10.5px] text-muted">Sesuai KTP / Paspor.</p>
                  )}
                </div>

                <div className="mt-4">
                  <div
                    className={`flex items-center gap-2 rounded-[10px] border bg-white px-3 pt-1.5 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100 ${
                      dErrors.phone ? "border-red-300" : "border-line"
                    }`}
                  >
                    <span className="mt-1">
                      <FlagID />
                    </span>
                    <div className="min-w-0 flex-1">
                      <label htmlFor="reg-phone" className="block text-[10.5px] font-medium text-muted">
                        Nomor HP{sentTo?.kind === "phone" ? "*" : " (opsional)"}
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        inputMode="tel"
                        value={dPhone}
                        onChange={(e) => setDPhone(e.target.value.replace(/\D/g, "").slice(0, 15))}
                        placeholder="081234567890"
                        className="w-full bg-transparent py-1 text-[13px] text-ink outline-none placeholder:text-[#A6ABB5]"
                      />
                    </div>
                  </div>
                  {dErrors.phone && <p className="mt-1 text-[10.5px] text-red-500">{dErrors.phone}</p>}
                </div>

                <div className="mt-4">
                  <div
                    className={`flex items-center rounded-[10px] border bg-white px-3 pt-1.5 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100 ${
                      dErrors.email ? "border-red-300" : dEmailValid ? "border-teal/40 bg-[#F7FCFA]" : "border-line"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <label htmlFor="reg-email" className="block text-[10.5px] font-medium text-muted">
                        Email{sentTo?.kind === "email" ? "*" : " (opsional)"}
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        value={dEmail}
                        onChange={(e) => setDEmail(e.target.value)}
                        placeholder="nama@example.com"
                        className="w-full bg-transparent py-1 text-[13px] text-ink outline-none placeholder:text-[#A6ABB5]"
                      />
                    </div>
                    {dEmailValid && <CircleCheck size={17} className="mr-1 shrink-0 text-teal" />}
                  </div>
                  {dErrors.email && <p className="mt-1 text-[10.5px] text-red-500">{dErrors.email}</p>}
                </div>

                <button
                  type="submit"
                  disabled={completeRegisterMutation.isPending}
                  className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-700 text-[13.5px] font-bold text-white transition-all duration-300 hover:bg-brand-800 hover:shadow-[0_14px_30px_-12px_rgba(0,78,173,0.6)] disabled:opacity-50"
                >
                  {completeRegisterMutation.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Menyimpan Profil...
                    </>
                  ) : (
                    "Selesaikan Pendaftaran"
                  )}
                </button>
                <Terms verb="Dengan mendaftar" />
              </form>,
            )
          )}

          {step === "classic" && (
            cardShell(
              <form onSubmit={handleClassicLogin} noValidate>
                <CardHead title="Masuk dengan Email & Password" onBack={() => setStep("entry")} />

                {cError && (
                  <div className="mt-4 flex items-center gap-2 rounded-[10px] bg-red-50 p-3 text-[12px] text-red-600">
                    <AlertCircle size={15} />
                    <span>{cError}</span>
                  </div>
                )}

                <div className="mt-4">
                  <div className="rounded-[10px] border border-line bg-white px-3 pt-1.5 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                    <label className="block text-[10.5px] font-medium text-muted">Email</label>
                    <input
                      type="email"
                      value={cEmail}
                      onChange={(e) => setCEmail(e.target.value)}
                      placeholder="nama@example.com"
                      className="w-full bg-transparent py-1 text-[13px] text-ink outline-none"
                    />
                  </div>
                </div>

                <div className="mt-3.5">
                  <div className="rounded-[10px] border border-line bg-white px-3 pt-1.5 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                    <label className="block text-[10.5px] font-medium text-muted">Password</label>
                    <input
                      type="password"
                      value={cPassword}
                      onChange={(e) => setCPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent py-1 text-[13px] text-ink outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loginMutation.isPending}
                  className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-700 text-[13.5px] font-bold text-white transition-all duration-300 hover:bg-brand-800 disabled:opacity-50"
                >
                  {loginMutation.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sedang Masuk...
                    </>
                  ) : (
                    "Masuk"
                  )}
                </button>

                <p className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("identity");
                      setIdError(null);
                    }}
                    className="text-[12px] font-semibold text-brand-700 hover:underline"
                  >
                    Lupa password? Masuk dengan OTP ➔
                  </button>
                </p>
              </form>,
            )
          )}
        </div>
      </div>

      {/* ---------- OTP modal ---------- */}
      {modal === "otp" && sentTo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1D26]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Masukkan kode OTP"
        >
          <div className="animate-panel relative w-full max-w-[430px] rounded-[14px] bg-white p-6 shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={() => {
                if (!otpBusy) setModal("none");
              }}
              aria-label="Tutup"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-page hover:text-ink"
            >
              <X size={16} />
            </button>

            <h2 className="font-display text-[17px] font-bold text-ink">Masukkan Kode OTP</h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
              {sentTo.kind === "email"
                ? "Masukkan 6 digit kode yang dikirim ke email:"
                : "Masukkan 6 digit kode yang dikirim ke nomor:"}
              <span className="mt-1 block font-bold tracking-wide text-ink">{sentTo.masked}</span>
            </p>

            <div className="mt-5 grid grid-cols-6 gap-2" onPaste={onOtpPaste}>
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    otpRefs.current[i] = el;
                  }}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  aria-label={`Digit ${i + 1}`}
                  value={d}
                  disabled={otpBusy}
                  onChange={(e) => onOtpChange(i, e.target.value)}
                  onKeyDown={(e) => onOtpKey(i, e)}
                  onFocus={(e) => e.target.select()}
                  className={`h-12 w-full rounded-[10px] border text-center text-[18px] font-bold text-ink outline-none transition ${
                    d
                      ? "border-brand-400 bg-brand-50"
                      : "border-line bg-white focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  } disabled:opacity-60`}
                />
              ))}
            </div>

            {otpError && (
              <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-red-500">
                <AlertCircle size={14} /> {otpError}
              </p>
            )}

            {otpBusy ? (
              <p className="mt-4 flex items-center gap-2 text-[12px] font-medium text-brand-700">
                <Loader2 size={14} className="animate-spin" /> Memverifikasi kode...
              </p>
            ) : (
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendCooldown > 0}
                  className="text-[12px] font-semibold text-brand-700 transition-colors hover:text-brand-800 hover:underline disabled:text-muted disabled:no-underline"
                >
                  {resendCooldown > 0 ? `Kirim ulang (${resendCooldown}s)` : "Kirim ulang OTP"}
                </button>
                <button
                  type="button"
                  onClick={() => verifyOtp()}
                  disabled={otp.join("").length !== 6}
                  className="rounded-lg bg-brand-700 px-3.5 py-1.5 text-[12px] font-bold text-white transition hover:bg-brand-800 disabled:opacity-40"
                >
                  Verifikasi
                </button>
              </div>
            )}
            {otpNote && <p className="mt-2 text-[11px] font-medium text-teal">{otpNote}</p>}
          </div>
        </div>
      )}

      {/* ---------- passkey modal ---------- */}
      {modal === "passkey" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1D26]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Set up passkey"
        >
          <div className="animate-panel w-full max-w-[430px] rounded-[14px] bg-white p-6 text-center shadow-2xl sm:p-7">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50">
              <KeyRound size={26} strokeWidth={2} className="text-brand-700" />
            </span>
            <h2 className="mt-4 font-display text-[17px] font-bold leading-snug text-ink">
              Akun Anda Siap Digunakan
            </h2>
            <ul className="mx-auto mt-5 max-w-[300px] space-y-3.5 text-left">
              <li className="flex items-center gap-3 text-[12.5px] font-medium text-ink">
                <ShieldCheck size={17} className="shrink-0 text-brand-600" />
                Keamanan tingkat tinggi
              </li>
              <li className="flex items-center gap-3 text-[12.5px] font-medium text-ink">
                <Fingerprint size={17} className="shrink-0 text-brand-600" />
                Login instan &amp; praktis
              </li>
              <li className="flex items-center gap-3 text-[12.5px] font-medium text-ink">
                <Cloud size={17} className="shrink-0 text-brand-600" />
                Data terenkripsi aman di cloud
              </li>
            </ul>
            <button
              type="button"
              onClick={() => finishAs(name)}
              className="mt-6 h-11 w-full rounded-[10px] bg-brand-700 text-[13.5px] font-bold text-white transition-all duration-300 hover:bg-brand-800 hover:shadow-[0_14px_30px_-12px_rgba(0,78,173,0.6)]"
            >
              Lanjut ke Beranda
            </button>
            <button
              type="button"
              onClick={() => finishAs(name)}
              className="mt-3 text-[12px] font-medium text-muted underline underline-offset-2 transition-colors hover:text-ink"
            >
              Lewati untuk sekarang
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
