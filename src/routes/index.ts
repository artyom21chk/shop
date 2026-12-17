import { createBrowserRouter } from "react-router";
import { Paths } from "./paths";
import Menu from "../pages/Menu";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRote from "../HOC/PrivateRote";
import Cart from "../pages/Cart";
import Profile from "../pages/Profile";
import PublicRoute from "../HOC/PublicRoute";
import MenuProduct from "../pages/MenuProduct";

export const router = createBrowserRouter([
  {
    path: Paths.menu,
    Component: PrivateRote,
    children: [
      {
        index: true,
        Component: Menu
      }
    ]
  },
  {
    path: Paths.menuProduct,
    Component: PrivateRote,
    children: [
      {
        index: true,
        Component: MenuProduct
      }
    ]
  },
  {
    path: Paths.cart,
    Component: PrivateRote,
    children: [
      {
        index: true,
        Component: Cart
      }
    ]
  },
  {
    path: Paths.profile,
    Component: PrivateRote,
    children: [
      {
        index: true,
        Component: Profile
      }
    ]
  },
  {
    path: Paths.login,
    Component: PublicRoute,
    children: [
      {
        index: true,
        Component: Login
      }
    ]
  },
  {
    path: Paths.register,
    Component: PublicRoute,
    children: [
      {
        index: true,
        Component: Register
      }
    ]
  },
]);