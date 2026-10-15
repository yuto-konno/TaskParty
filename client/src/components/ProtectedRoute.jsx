import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return (
      <Navigate
        to="/"
        replace
        state={{ message: "You need to sign in first." }}
      />
    );
  }
  return children;
};

export default ProtectedRoute;