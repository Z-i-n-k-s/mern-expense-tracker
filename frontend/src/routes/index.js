import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import ForgotPassword from "../pages/ForgotPassword";
import Home from "../pages/Home";
import Login from "../pages/Login";
import SignUP from "../pages/SignUP";
import Adminpanel from "../pages/Adminpanel";
import AllUsers from "../pages/AllUsers";
import ProtectedRoute from "./ProtectedRoute";
import { useSelector } from "react-redux";

// Redirect component for root path
const RootRedirect = () => {
  const user = useSelector((state) => state?.user?.user);
  return <Navigate to={user ? "/home" : "/login"} replace />;
};
const GuestRoute = ({ children }) => {
  const user = useSelector((state) => state?.user?.user);
  // If user is logged in, redirect to home
  if (user) {
    return <Navigate to="/home" replace />;
  }
  // Otherwise, render the page
  return children;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <RootRedirect /> },
      { path: "login", element: <GuestRoute><Login /></GuestRoute> },
      { path: "forgot-password", element: <GuestRoute><ForgotPassword /></GuestRoute> },
      { path: "sign-up", element: <GuestRoute><SignUP /></GuestRoute> },
      { path: "home", element: <ProtectedRoute><Home /></ProtectedRoute> },
      {
        path: "admin-panel",
        element: <ProtectedRoute><Adminpanel /></ProtectedRoute>,
        children: [
          {
            path: "all-users",
            element: <ProtectedRoute><AllUsers /></ProtectedRoute>,
          },
        ],
      },
    ],
  },
]);

export default router;