import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../store/auth.store";
import { createPaymentApi, simulateWebhookPaymentApi } from "../api/payment.api";
import { cancelBookingApi, confirmFreeBookingApi, getMyTicketsApi } from "../api/eticket.api";

const tokenOf = () => {
    const token = useAuthStore.getState().token;
    if (!token) throw new Error("Silakan login dulu");
    return token;
};

export const useCreatePayment = () => {
    return useMutation({
        mutationFn: (bookingId: string) => createPaymentApi(tokenOf(), bookingId),
    });
};

export const useSimulatePayment = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ orderId, paymentMethod }: { orderId: string; paymentMethod?: string }) =>
            simulateWebhookPaymentApi(orderId, paymentMethod),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
            queryClient.invalidateQueries({ queryKey: ["my-tickets"] });
        },
    });
};

export const useMyTickets = () => {
    const token = useAuthStore((s) => s.token);
    return useQuery({
        queryKey: ["my-tickets"],
        queryFn: () => getMyTicketsApi(tokenOf()),
        enabled: !!token,
        retry: false,
    });
};

export const useConfirmFree = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (bookingId: string) => confirmFreeBookingApi(tokenOf(), bookingId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["my-tickets"] });
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
        },
    });
};

export const useCancelBooking = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (bookingId: string) => cancelBookingApi(tokenOf(), bookingId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
        },
    });
};
