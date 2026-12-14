import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRoles }) {
  // Check whether a token exists
  const token =
    localStorage.getItem("stitchora-token") ||
    sessionStorage.getItem("stitchora-token");

  // Retrieve logged-in user information
  const storedUser =
    localStorage.getItem("stitchora-user") ||
    sessionStorage.getItem("stitchora-user");

  // Redirect users who are not logged in
  if (!token || !storedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(storedUser);
  } catch {
    localStorage.removeItem("stitchora-user");
    sessionStorage.removeItem("stitchora-user");
    localStorage.removeItem("stitchora-token");
    sessionStorage.removeItem("stitchora-token");

    return <Navigate to="/login" replace />;
  }

  // Check whether the user's role is permitted
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Allow access to the requested page
  return <Outlet />;
}

export default ProtectedRoute;
