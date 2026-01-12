import { createBrowserRouter } from "react-router-dom";

import { MainPage } from "../page/MainPage";
import { SignUpPage } from "../page/sugnup";
import { SignInPage } from "../page/sugnIn";
import Catalog from "../page/Catalog";
import { Posts } from "../page/Posts";
import { Author } from "../page/Author";
import { Contact } from "../page/Contact";
import AdminPanel from "../features/post/Admin/AdminPanel";
import Basket from "../page/basket";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/adminPanel",
    element: <AdminPanel />,
  },
  {
    path: "signup",
    element: <SignUpPage />,
  },
  {
    path: "login",
    element: <SignInPage />,
  },
  {
    path: "catalog",
    element: <Catalog />,
  },
  {
    path: "/author",
    element: <Author />,
  },
  {
    path: "/basket",
    element: <Basket />,
  },
  {
    path: "/posts",
    element: <Posts />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
]);
