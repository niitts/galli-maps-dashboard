import { createBrowserRouter } from "react-router-dom";

import Layout from "./layouts/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import UserAnalytics from "./pages/UserAnalytics";
import Reports from "./pages/Reports";
import MapPage from "./pages/MapPage";
import Contribution from "./components/Contribution";
import Login from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/user-analytics", element: <UserAnalytics /> },
      { path: "/contributions", element: <Contribution /> },
      { path: "/reports", element: <Reports /> },
      { path: "/map", element: <MapPage /> },
    ],
  },
]);