import { useState } from "react";
import { Mail, User, Loader2 } from "lucide-react";

import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";
import SocialLogin from "./SocialLogin";
import { useNavigate} from "react-router-dom";
import { useLogin } from "../../hooks/use-auth";

type AuthMode = "login" | "signup";

type FormErrors = {
    name?: string;
    email?: string;
    password?: string;
};

type AuthFormProps = {
    mode: AuthMode;
    onModeChange: (mode: AuthMode) => void;
};

export default function AuthForm({
    mode,
    onModeChange,
}: AuthFormProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    const loginMutation = useLogin();

    const [remember, setRemember] = useState(true);
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [forgotNote, setForgotNote] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        loginMutation.mutate(
            {
                email,
                password,
            },
            {
                onSuccess : () => {
                    navigate("/dashboard")
                }
            }
        )
    }

    const forgot = () => {
        if (
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            setForgotNote(
                `Password reset link sent to ${email}.`
            );

            setErrors((current) => ({
                ...current,
                email: undefined,
            }));
        } else {
            setForgotNote(null);

            setErrors((current) => ({
                ...current,
                email:
                    "Enter your email above first, then tap Forgot Password.",
            }));
        }
    };

    const social = (
        provider: "google" | "apple"
    ) => {
        console.log(`Social login: ${provider}`);

        setLoading(true);

        window.setTimeout(() => {
            setLoading(false);
            navigate("#/");
        }, 900);
    };

    const toggleMode = () => {
        onModeChange(
            mode === "login"
                ? "signup"
                : "login"
        );

        setErrors({});
        setForgotNote(null);
    };

    return (
        <div className="animate-panel w-full max-w-[560px] rounded-2xl bg-[#F7F8FA] px-6 py-10 shadow-[0_28px_70px_-38px_rgba(29,29,38,0.4)] sm:px-12">
            {/* Header */}
            <div className="text-center">
                <h2 className="font-display text-[26px] font-bold tracking-tight text-ink">
                    {mode === "login"
                        ? "HI, Welcome"
                        : "Create account"}
                </h2>

                <p className="mt-2 text-[12px] text-muted">
                    {mode === "login"
                        ? "Please login to your account"
                        : "Start your journey with Lawet"}
                </p>
            </div>

            <form
                className="mt-7 space-y-4 text-left"
                onSubmit={handleSubmit}
                noValidate
            >
                {/* Name */}
                {mode === "signup" && (
                    <AuthInput
                        id="name"
                        label="Full name"
                        placeholder="Your name"
                        value={name}
                        onChange={setName}
                        icon={User}
                        error={errors.name}
                    />
                )}

                {/* Email */}
                <AuthInput
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={setEmail}
                    icon={Mail}
                    error={errors.email}
                />

                {/* Password */}
                <PasswordInput
                    value={password}
                    onChange={setPassword}
                    error={errors.password}
                />

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-brand-700 text-[12.5px] font-semibold text-white transition-all duration-300 hover:bg-brand-800 hover:shadow-[0_12px_26px_-12px_rgba(87,51,135,0.8)] disabled:opacity-70"
                >
                    {loginMutation.isPending && (
                        <Loader2
                            size={14}
                            className="animate-spin"
                        />
                    )}

                    {loading
                        ? "Please wait…"
                        : mode === "login"
                            ? "Login"
                            : "Sign Up"}
                </button>

                {loginMutation.isError && (
                    <p>loginMutation.error.message</p>
                )}

                
                {/* Remember + Forgot */}
                <div className="flex items-center justify-between gap-3">
                    <label className="flex cursor-pointer select-none items-center gap-2 text-[11px] font-medium text-ink">
                        <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) =>
                                setRemember(e.target.checked)
                            }
                            className="h-3.5 w-3.5 cursor-pointer rounded accent-[#E2703A]"
                        />

                        Remember me
                    </label>

                    <button
                        type="button"
                        onClick={forgot}
                        className="text-[11px] font-medium text-muted transition-colors hover:text-brand-700"
                    >
                        Forgot Password ?
                    </button>
                </div>

                {/* Forgot message */}
                {forgotNote && (
                    <p className="text-[11px] font-medium text-teal">
                        {forgotNote}
                    </p>
                )}

                {/* Social login */}
                <SocialLogin
                    loading={loading}
                    onSocialLogin={social}
                />

                {/* Mode switch */}
                <p className="pt-1 text-center text-[11.5px] text-muted">
                    {mode === "login"
                        ? "Don't have an account?"
                        : "Already have an account?"}{" "}

                    <button
                        type="button"
                        onClick={toggleMode}
                        className="font-semibold text-brand-700 transition-colors hover:text-brand-800 hover:underline"
                    >
                        {mode === "login"
                            ? "Sign Up"
                            : "Login"}
                    </button>
                </p>
            </form>
        </div>
    );
}
