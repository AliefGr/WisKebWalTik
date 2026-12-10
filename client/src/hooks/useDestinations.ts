import { useQuery } from "@tanstack/react-query";
import { getDestinationById, getDestinations, getTicketsByDestinations } from "../api/destinations.api";
import type { ApiDestination, ApiTicket } from "../types/destination";

export const useDestinations = () => {
    return useQuery<ApiDestination[]>({
        queryKey: ["destinations"],
        queryFn: getDestinations,
    });
};

export const useDestinationById = (id: string) => {
    return useQuery<ApiDestination>({
        queryKey: ["destination", id],
        queryFn: () => getDestinationById(id),
        enabled: !!id,
    });
};

export const useTicketsByDestinations = (destinationId: string) => {
    return useQuery<ApiTicket[]>({
        queryKey: ["destination-tickets", destinationId],
        queryFn: () => getTicketsByDestinations(destinationId),
        enabled: !!destinationId,
    });
};
