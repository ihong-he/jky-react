import { createBrowserRouter } from "react-router-dom";
import Layouts from "@/pages/Layout";
import Login from "@/pages/Login";
import Home from "@/pages/Home";
import Article from "@/pages/Article";
import Publish from "@/pages/Publish";
import AuthRoute from "@/components/AuthRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthRoute>
        <Layouts />
      </AuthRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "/article", element: <Article /> },
      { path: "/publish", element: <Publish /> },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

export default router;
