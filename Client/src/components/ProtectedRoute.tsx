
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProtectedRoute() {
    const [status, setStatus] = useState<"loading" | "authenticated" | "unauthenticated">("loading");
    const location = useLocation();

    useEffect(() => {
        let cancelled = false;

        async function checkAuth() {
            try {
                const response = await fetch(`${API_URL}/auth/me`, {
                    method: "GET",
                    credentials: "include",
                });

                if (!response.ok) {
                    if (!cancelled) setStatus("unauthenticated");
                    return;
                }

                if (!cancelled) setStatus("authenticated");
            } catch {
                if (!cancelled) setStatus("unauthenticated");
            }
        }

        checkAuth();

        return () => {
            cancelled = true;
        };
    }, []);

    if (status === "loading") {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#09090b]">
                <div className="size-9 animate-spin rounded-full border-2 border-pink-500 border-t-transparent" />
            </div>
        );
    }

    if (status === "unauthenticated") {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <Outlet />;
}
