import { useMe } from "../hooks/use-auth";

export default function Dashboard() {
    const {
        data: user,
        isLoading,
        isError,
        error,
    } = useMe();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <div>
            <h1>Dashboard</h1>

            <p>Nama: {user?.name}</p>
            <p>Email: {user?.email}</p>
        </div>
    );
}
