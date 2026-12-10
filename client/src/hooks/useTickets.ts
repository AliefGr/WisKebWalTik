import { useQuery } from "@tanstack/react-query"
import { getTicketByIdAPI } from "../api/ticket.api"

export const useTicket = (ticketId: string) => {
    return useQuery({
        queryKey: ["ticket", ticketId],
        queryFn: () => getTicketByIdAPI(ticketId),
        enabled: !!ticketId
    })
}