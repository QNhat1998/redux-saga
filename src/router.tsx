import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./page/Login";
import Admin from "./page/Admin";
import AdminLayout from "./layout/Admin";
import NotFound from "./page/NotFound";
import { PrivateRoute } from "./components/PrivateRoute";
import StudentList from "./page/student/StudentList";
import AddEditStudent from "./page/student/AddEditStudent";
import CityList from "./page/city/CityList";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Admin />,
          },
          {
            path: "students",
            element: <StudentList />,
          },
          {
            path: "students/add",
            element: <AddEditStudent />,
          },
          {
            path: "students/:studentId",
            element: <AddEditStudent />,
          },
          {
            path: "cities",
            element: <CityList />,
          },
        ],
      },
    ],
  },
  {
    path: "/",
    element: <Navigate to="/admin" replace />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
