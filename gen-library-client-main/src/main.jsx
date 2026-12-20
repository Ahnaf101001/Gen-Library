import React, { lazy } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "@fontsource-variable/figtree";
import "@fontsource-variable/newsreader";
import "./index.css";
import AuthProvider from "./authproviders/AuthProvider";
import ErrorBoundary from "./components/ErrorBoundary";
import PrivateRoute from "./routes/PrivateRoute";
import Root from "./routes/Root";
import redirects from "./routes/redirects";
import Home from "./pages/Home Page/Home";
import ErrorPage, { NotFound } from "./pages/Error Page/Error";

const LogIn = lazy(() => import("./pages/Log In/LogIn"));
const Register = lazy(() => import("./pages/Register/Register"));
const News = lazy(() => import("./pages/News/News"));
const Events = lazy(() => import("./pages/Events/Events"));
const AllBooks = lazy(() => import("./pages/All Books/AllBooks"));
const Category = lazy(() => import("./pages/Category/Category"));
const Details = lazy(() => import("./pages/Details/Details"));
const BorrowedBooks = lazy(() => import("./pages/Borrowed Books/B_Books"));
const AddBook = lazy(() => import("./pages/Add Book/AddBook"));
const Update = lazy(() => import("./pages/Update Book/Update"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "/login", element: <LogIn /> },
      { path: "/register", element: <Register /> },
      { path: "/news", element: <News /> },
      { path: "/events", element: <Events /> },
      {
        element: <PrivateRoute />,
        children: [
          { path: "/all-books", element: <AllBooks /> },
          { path: "/category/:slug", element: <Category /> },
          { path: "/book/:id", element: <Details /> },
          { path: "/borrowed-books", element: <BorrowedBooks /> },
          { path: "/add-book", element: <AddBook /> },
          { path: "/update-book/:id", element: <Update /> },
        ],
      },
      ...redirects,
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
