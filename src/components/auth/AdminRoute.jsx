import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminRoute = () => {
  const { isAuthenticated, role, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Allow either ROLE_ADMIN or ADMIN based on how your backend represents it
  if (role !== 'ROLE_ADMIN' && role !== 'ADMIN') {
    return <Navigate to="/" replace />; // Unauthorized, send to home
  }

  return <Outlet />;
};

export default AdminRoute;
