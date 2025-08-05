/* eslint-disable react/prop-types */
import { Navigate, useLocation } from "react-router-dom";


import useAuth from "../hooks/useAuth";
import AdminLoader from "../pages/AdminLoader";
import useAdmin from "../hooks/useAdmin";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const [isAdmin, isAdminLoading] = useAdmin();
  const location = useLocation();
  if (loading || isAdminLoading) {
    return <AdminLoader></AdminLoader>;
  }
  if (user && isAdmin) {
    return children;
  }
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default AdminRoute;
