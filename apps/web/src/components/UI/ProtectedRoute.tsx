/**
 * ProtectedRoute — redirects unauthenticated users to /login.
 * Shows a loading spinner while checking auth status.
 */
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Spinner from "./Spinner";

interface Props {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="page-bg flex items-center justify-center">
                <Spinner />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}
