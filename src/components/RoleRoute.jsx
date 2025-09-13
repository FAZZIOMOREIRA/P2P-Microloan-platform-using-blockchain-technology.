import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function RoleRoute({ allow = [] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!allow.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
  
/*/ src/components/RoleRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

export default function RoleRoute({ allow }) {
  const role = localStorage.getItem("role"); // 👈 read role from storage

  if (allow.includes(role)) {
    return <Outlet />;
  }

  return <Navigate to="/login" replace />;
}
  */
