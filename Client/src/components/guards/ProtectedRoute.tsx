import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useCurrentUser } from "../../hooks/auth/useCurrentUser";
import Spinner from "../ui/Spinner";


export default function ProtectedRoute() {
  const location = useLocation();
  const { data, isLoading } = useCurrentUser();

  if (isLoading) return <Spinner />;
  if (!data?.user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}