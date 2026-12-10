import { useMutation, useQuery } from "@tanstack/react-query";
import { getMe, login, sendOtp, verifyOtp, completeRegister, googleAuth } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";

export const useLogin = () => {
    const setToken = useAuthStore(
        (state) => state.setToken
    );

    return useMutation({
        mutationFn: login,
        onSuccess: (result) => {
            setToken(result.token);
        },
    });
};

export const useMe = () => {
    const token = useAuthStore(
        (state) => state.token
    );

    return useQuery({
        queryKey: ["me"],
        queryFn: () => getMe(token!),
        enabled: !!token,
        retry: false,
    });
};

export const useSendOtp = () => {
    return useMutation({
        mutationFn: sendOtp,
    });
};

export const useVerifyOtp = () => {
    const setToken = useAuthStore((state) => state.setToken);

    return useMutation({
        mutationFn: verifyOtp,
        onSuccess: (result) => {
            if (result.token) {
                setToken(result.token);
            }
        },
    });
};

export const useCompleteRegister = () => {
    const setToken = useAuthStore((state) => state.setToken);

    return useMutation({
        mutationFn: completeRegister,
        onSuccess: (result) => {
            if (result.token) {
                setToken(result.token);
            }
        },
    });
};

export const useGoogleAuth = () => {
    const setToken = useAuthStore((state) => state.setToken);

    return useMutation({
        mutationFn: googleAuth,
        onSuccess: (result) => {
            if (result.token) {
                setToken(result.token);
            }
        },
    });
};
