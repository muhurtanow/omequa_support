import { createBrowserRouter, Navigate } from "react-router-dom";
import PublicRoute from "@/layouts/publicLayout";

import DashboardPage from "@/pages/Dashboard";
import SignupPage from "@/pages/auth/signup";
import LoginPage from "@/pages/auth/login";
import CirclePage from "@/pages/admin/Circle";
import UserDetailsPage from "@/pages/admin/UserDetails";
import PaymentPage from "@/pages/admin/Payment";
import OtpDetailsPage from "@/pages/admin/OtpDetails";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/admin/circles" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/signup", element: <SignupPage /> },
      
      {
        path: "/admin",
        element: <DashboardPage />,
        children: [
          { index: true, element: <Navigate to="circles" replace /> },
          { path: "circles", element: <CirclePage /> },
          { path: "users", element: <UserDetailsPage /> },
          { path: "payment", element: <PaymentPage /> },
          { path: "otp-details", element: <OtpDetailsPage /> },
        ],
      },
    ],
  },
]);

export default Router;
