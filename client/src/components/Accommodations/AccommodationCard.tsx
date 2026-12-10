import { Link } from "react-router-dom";

interface AccommodationCardProps {
    accommodation: {
        id: string;
        name: string;
        description: string;
        type: string;
        price: number;
        location: {
            city: string;
            state: string;
        };
        media: {
            url: string;
        };
    };
}

const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(price);
};

export default function AccommodationsCard({ accommodation }: AccommodationCardProps) {
    return (
        <>
            <Link to={`/accommodations/${accommodation.id}`} className="group block overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg" >

                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                        src={accommodation.media.url}
                        alt={accommodation.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                </div >

                <div className="p-4">
                    <div className="mb-1 text-sm text-gray-500">
                        {accommodation.type}
                    </div>

                    <h3 className="line-clamp-1 text-lg font-semibold">
                        {accommodation.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray t-500">
                        {accommodation.location.city},{" "}
                        {accommodation.location.state}
                    </p>

                    <div className="mt-4">
                        <span className="text-lg font-bold">
                            {formatPrice(accommodation.price)}
                        </span>

                        <span className="text-sm text-gray-500">
                            {" "}
                            / malam
                        </span>
                    </div>
                </div>
            </Link >
        </>
    )
}
