import { useMutation, useQuery } from "@tanstack/react-query"
import { useAuthStore } from "../store/auth.store"
import { createBookingApi, getBooikingById, getMyBookingsApi, type CreateBookingPayload } from "../api/booking.api";


export const UseCreateBookings = () => {
    const token = useAuthStore(
        (state) => state.token
    );

    return useMutation({
        mutationFn: (payload: CreateBookingPayload) => createBookingApi(token!, payload!)
    })
}

// alias camelCase untuk kode baru (CheckoutPage pakai yang ini).
// Nama lama UseCreateBookings tetap ada biar import lama tidak rusak.
export const useCreateBooking = UseCreateBookings;

export const useMyBookings = () => {
    const token = useAuthStore((state) => state.token);

    return useQuery({
        queryKey: ['bookings'],
        queryFn: () => getMyBookingsApi(token!),
        enabled: !!token
    })
}


export const useBookingById = (bookingId: string) => {
    const token = useAuthStore((state) => state.token);

    return useQuery({ 
        queryKey: ['booking', bookingId],
        queryFn: () => getBooikingById(token!, bookingId),
        enabled: !!token && !!bookingId,
    })
}



