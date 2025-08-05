/* eslint-disable react/prop-types */
import { Navigate, useLocation } from "react-router-dom";
import useAdmin from "../hooks/useAdmin";
import useEmployee from "../hooks/useEmployee";
import LoadingSpinner from "../components/Shared/LoadingSpinner";
// import usePaymentStatus from "../hooks/usePaymentStatus";

const PrivateRouteWithRole = ({ children }) => {
  const location = useLocation();
  const [isAdmin, adminLoading] = useAdmin();
  const [isEmployee, employeeLoading] = useEmployee();
  // const [isPaid] = usePaymentStatus();

  // Show spinner while loading
  if (adminLoading || employeeLoading) {
    return <LoadingSpinner />;
  }

  // If user is admin or employee, allow access
  if (isAdmin || isEmployee) {
    return children;
  }

  // Otherwise redirect to home
  return <Navigate to="/"  state={{ from: location }} replace />;

};

export default PrivateRouteWithRole;
