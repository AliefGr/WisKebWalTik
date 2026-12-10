type LoginPayload = {
    email: string;
    password: string;
};

import { API_URL } from "../lib/api";
// base URL sekarang dari VITE_API_URL (lib/api.ts), bukan hardcoded + trailing slash.
// Path di bawah memakai `${API_URL}/auth/...` (dengan slash depan).

export const login = async (payload: LoginPayload) => {
    const response = await fetch(
        `${API_URL}/auth/login`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message);
    }

    console.log(result)

    return result;
};

export const getMe = async (token: string) => {
    const response = await fetch(
        `${API_URL}/auth/me`,
        {
            headers: {
                "Content-Type" : "application/json",
                "Authorization": `Bearer ${token}`,
            },
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message);
    }

    return result.data;
};

// ─── OTP-based auth API ────────────────────────────────────────────────────────

export type SendOtpPayload = {
    identifier: string;
    type: "email" | "phone";
};

export const sendOtp = async (payload: SendOtpPayload) => {
    const response = await fetch(`${API_URL}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || "Gagal mengirim kode OTP");
    }
    return result;
};

export type VerifyOtpPayload = {
    identifier: string;
    otp: string;
};

export type VerifyOtpResponse = {
    success: boolean;
    isNewUser: boolean;
    token?: string;
    tempToken?: string;
    user?: any;
    message?: string;
};

export const verifyOtp = async (payload: VerifyOtpPayload): Promise<VerifyOtpResponse> => {
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || "Kode OTP tidak valid");
    }
    return result;
};

export type CompleteRegisterPayload = {
    tempToken: string;
    name: string;
    phone?: string;
    email?: string;
};

export const completeRegister = async (payload: CompleteRegisterPayload) => {
    const response = await fetch(`${API_URL}/auth/register-complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || "Gagal menyelesaikan pendaftaran");
    }
    return result;
};

export const googleAuth = async (idToken: string) => {
    const response = await fetch(`${API_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
    });

    const result = await response.json();
    if (!response.ok) {
        // BE mengirim `detail` saat non-production (lihat otp.controller.ts) —
        // tampilkan biar penyebab asli (mis. "Token used too late") kelihatan di UI.
        const detail = (result as any)?.detail ? ` (${(result as any).detail})` : "";
        throw new Error(`${result.message || "Gagal autentikasi Google"}${detail}`);
    }
    return result;
};
