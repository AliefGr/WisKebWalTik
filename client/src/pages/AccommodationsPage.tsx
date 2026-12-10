import AccommodationsCard from "../components/Accommodations/AccommodationCard";
import { useAccomodations } from "../hooks/useAccommodations"

export default function AccommodationsPage() {

    const { data: accommodations, isLoading, isError, error } = useAccomodations();

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (isError) {
        return <div className="p-8 text-red-500">
            {error.message}
        </div>
    }


    return (
        <>
            {accommodations?.length === 0 ? (
                <p className="text-gray-500">
                    Belum ada penginapan.
                </p>
            ) : (

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {accommodations?.map((accommodation: any) => (
                        <AccommodationsCard
                            key={accommodation.id}
                            accommodation={accommodation}
                        />
                    ))}
                </div>
            )

            }

        </>
    )
}
