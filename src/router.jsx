import { createHashRouter } from "react-router";
import Login from "./views/Login";
import Home from "./views/font/Home";
import Products from "./views/font/Products";
import SingleProduct from "./views/font/SingleProduct";
import Cart from "./views/font/Cart";
import NotFound from "./views/font/NotFound";
import FrontendLayout from "./layout/FrontendLayout";
import AdminLayout from "./layout/AdminLayout";
import Service from "./views/font/service";
import ProductList from "./views/admin/ProductList";
import AdminOrders from "./views/admin/AdminOrders";
import Checkout from "./views/font/Checkout";

export const routes = () =>
  createHashRouter([
    {
      path: "/",
      element: <FrontendLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "product",
          element: <Products />,
        },
        {
          path: "product/:id",
          element: <SingleProduct />,
        },
        {
          path: "cart",
          element: <Cart />,
        },
        {
          path: "checkout",
          element: <Checkout />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "service",
          element: <Service />,
        },
      ],
    },
    {
      path: "/admin",
      element: <AdminLayout />,
      children: [
        {
          path: "productlist",
          element: <ProductList />,
        },
        {
          path: "order",
          element: <AdminOrders />,
        },
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);
