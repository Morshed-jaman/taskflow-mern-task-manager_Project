import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

const AdminRoute = () => {
  const { user, authLoading } = useAuth();

  if (authLoading) {
    return <Loader fullScreen text="Checking admin access..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" replace state={{ error: 'Access denied' }} />;
  }

  return <Outlet />;
};

export default AdminRoute;
