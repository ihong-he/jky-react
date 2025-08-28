import { createBrowserRouter } from "react-router-dom";
import Layout from "@/pages/Layout";
import Login from "@/pages/Login";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: []
    },
    {
        path: "/login",
        element: <Login />,
    }
]);