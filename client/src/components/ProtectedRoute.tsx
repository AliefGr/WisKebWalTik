import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/auth.store"
import { useEffect } from "react";
import { useMe } from "../hooks/use-auth";

export default function ProtectedRoute(){

    const token = useAuthStore((state) => state.token);
    const logout = useAuthStore((state) => state.logout);

    const {isLoading, isError} = useMe();

    useEffect(() => {
        if (isError) {
            logout();
        }
    }, [isError, logout]);
    
    if(!token){
        return <Navigate to={"/login"} replace/>
    }

        // Belum tahu token valid atau tidak
    if (isLoading) {
        return <div>Checking authentication...</div>;
    }


    // Token ada tapi tidak valid
    if (isError) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet/>
}
