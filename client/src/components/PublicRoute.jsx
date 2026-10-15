import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (token) {
    // Already signed in → no need for the login/landing page
    return <Navigate to="/party" replace />;
  }
  return children;
};

export default PublicRoute;