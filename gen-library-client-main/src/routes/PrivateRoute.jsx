import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../authproviders/AuthContext";
import PageSpinner from "../components/PageSpinner";

const PrivateRoute = () => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <PageSpinner />;
    if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
    return <Outlet />;
};

export default PrivateRoute;
