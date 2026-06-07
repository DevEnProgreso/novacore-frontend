import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = useSelector((state) => state.userAuthStore);

  if (!user.token) {
    return <Navigate to="/login" />;
  }

  if (user.role?.toLowerCase() !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}

export default AdminRoute;
