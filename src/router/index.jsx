import { createBrowserRouter } from "react-router-dom";
import Layouts from "@/pages/Layout";
import Login from "@/pages/Login";
import AuthRoute from "@/components/AuthRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthRoute>
        <Layouts />
      </AuthRoute>
    ),
    children: [],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

export default router;
