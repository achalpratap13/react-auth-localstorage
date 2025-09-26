import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Dashbord from "./components/Dashbord";
import Navbar from "./components/Navbar";
import ParamComp from "./components/ParamComp";
import Courses from "./components/Courses";
import MockTest from "./components/MockTest";
import Reports from "./components/Reports";
import NotFound from "./components/NotFound";
import PvtRoute from "./components/PvtRoute";
import PublicRoute from "./components/PublicRoute.jsx";
import Login from "./components/Login";

// Layout with Navbar
const Layout = () => (
  <div>
    <Navbar />
    <Outlet />
  </div>
);

const router = createBrowserRouter([
  // Public routes (login page)
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  //  Private routes
  {
    element: <PvtRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          { index: true, element: <Home /> },
          { path: "about", element: <About /> },
          { path: "student/:id", element: <ParamComp /> },
          {
            path: "dashboard",
            element: <Dashbord />,
            children: [
              { path: "courses", element: <Courses /> },
              { path: "mocktest", element: <MockTest /> },
              { path: "reports", element: <Reports /> },
            ],
          },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
