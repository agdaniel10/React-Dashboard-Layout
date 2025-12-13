import { createBrowserRouter } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import Overview from "../pages/Overview";
import Transactions from "../pages/Transactions";
import Settings from "../pages/Settings";
import Profile from "../components/Profile";

const router = createBrowserRouter([
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "overview", element: <Overview /> },
      { path: "transactions", element: <Transactions /> },
      { path: "settings", element: <Settings /> },
      { path: "profile", element: <Profile /> },
    ]
  }
]);

export default router;
