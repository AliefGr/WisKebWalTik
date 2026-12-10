import { useQuery } from "@tanstack/react-query"
import { getAccommodationApi, getAccommodationByIdApi } from "../api/accommodations.api"
import type { ApiAccommodation } from "../types/accommodation"

export const useAccomodations = () =>{
    return useQuery<ApiAccommodation[]>({
        queryKey: ["accommodations"],
        queryFn: () => getAccommodationApi(),
    })
} 

export const useAccomodation = (id: string) => {
    return useQuery<ApiAccommodation>({
        queryKey: ["accommodation", id],
        queryFn: () => getAccommodationByIdApi(id),
        enabled: !!id
    })
}
