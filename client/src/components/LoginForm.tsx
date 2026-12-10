import { useState } from "react"
import { useLogin } from "../hooks/use-auth";
import { useAuthStore } from "../store/auth.store";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const loginMutation = useLogin();

    const token = useAuthStore(
        (state) => state.token
    );

    console.log("ZUSTAND TOKEN:", token);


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
        );
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <input
                type="password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                type="submit"
                disabled={loginMutation.isPending}
            >
                {loginMutation.isPending
                    ? "Loading..."
                    : "Login"}
            </button>

            {loginMutation.isError && (
                <p>
                    {loginMutation.error.message}
                </p>
            )}
        </form>
    );
}
