import { useParams } from "react-router-dom";
import { useAccomodation } from "../hooks/useAccommodations";

export default function AccommodationDetail() {

    const { id } = useParams();

    const { data: accommodation, isLoading, isError, error } = useAccomodation(id!);

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (isError) {
        return <p>{error.message}</p>
    }

    if (!accommodation) {
        return <p>Accommodation Detaile tidak di temukan</p>
    }


    return (
        <>
            <div>
                <h1>{accommodation.name}</h1>
                <p>{accommodation.description}</p>

                {/* Media */}
                {accommodation.media?.url && (
                    <img
                        src={accommodation.media.url}
                        alt={accommodation.name}
                        style={{ maxWidth: "400px", borderRadius: "8px" }}
                    />
                )}

                {/* Lokasi */}
                <h3>Lokasi</h3>
                <p>
                    {accommodation.location?.address}, {accommodation.location?.city},{" "}
                    {accommodation.location?.state}
                </p>
                <p>Koordinat: {accommodation.location?.coordinates}</p>
                {/* Harga */}
                <h3>Harga</h3>
                <p>Rp {accommodation.price.toLocaleString("id-ID")}</p>

                {/* Fasilitas */}
                <h3>Fasilitas</h3>
                <ul>
                    {accommodation.facilities?.map((fasilitas: string) => (
                        <li key={fasilitas}>{fasilitas}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}
