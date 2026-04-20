import { Navigate, Outlet } from "react-router-dom";

export function PrivateRoute() {
  // Check if user is logged in
  // If yes, show route (using Outlet for nested routes in v6+)
  // Otherwise, redirect to login page
  const isLoggedIn = Boolean(localStorage.getItem("access_token"));

  if (!isLoggedIn) return <Navigate to="/login" replace />;

  return <Outlet />;
}
