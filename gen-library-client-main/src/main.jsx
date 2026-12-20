import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './routes/Root';
import Error from './pages/Error Page/Error';
import AuthProvider from './authproviders/AuthProvider';
import LogIn from './pages/Log In/LogIn';
import Register from './pages/Register/Register';
import Home from './pages/Home Page/Home';
import News from './pages/News/News';
import Events from './pages/Events/Events';
import AddBook from './pages/Add Book/AddBook';
import AllBooks from './pages/All Books/AllBooks';
import B_Books from './pages/Borrowed Books/B_Books';
import PrivateRoute from './routes/PrivateRoute';
import Manga from './pages/Category/Manga';
import History from './pages/Category/History';
import Mystery from './pages/Category/Mystery';
import SciFi from './pages/Category/SciFi';
import Update from './pages/Update Book/Update';
import Details from './pages/Details/Details';
import Borrow from './pages/Borrow/Borrow';
import MangaDetails from './pages/Details/MangaDetails';
import HistoryDetails from './pages/Details/HistoryDetails';
import MysteryDetails from './pages/Details/MysteryDetails';
import BorrowManga from './pages/Borrow/BorrowManga';
import BorrowHistory from './pages/Borrow/BorrowHistory';
import BorrowMystery from './pages/Borrow/BorrowMystery';
import BorrowSciFi from './pages/Borrow/BorrowSciFi';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <Error></Error>,
    children: [
      {
        path:"/",
        element:<Home></Home>,
      },
      {
        path: '/login',
        element: <LogIn></LogIn>,
      },
      {
        path: '/register',
        element: <Register></Register>,
      },
      {
        path: '/news',
        element: <News></News>,
      },
      {
        path: '/events',
        element: <Events></Events>,
      },
      {
        path: '/addBook',
        element: <PrivateRoute><AddBook></AddBook></PrivateRoute>,
      },
      {
        path: '/allBooks',
        element: <PrivateRoute><AllBooks></AllBooks></PrivateRoute>,
        loader: () => fetch('https://gen-library-server.vercel.app/allBooks')
      },
      {
        path: '/details/:id',
        element: <PrivateRoute><Details></Details></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/allBooks/${params.id}`)
      },
      {
        path: '/mangaDetails/:id',
        element: <PrivateRoute><MangaDetails></MangaDetails></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/manga/${params.id}`)
      },
      {
        path: '/historyDetails/:id',
        element: <PrivateRoute><HistoryDetails></HistoryDetails></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/history/${params.id}`)
      },
      {
        path: '/mysteryDetails/:id',
        element: <PrivateRoute><MysteryDetails></MysteryDetails></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/mystery/${params.id}`)
      },
      {
        path: '/sciFiDetails/:id',
        element: <PrivateRoute><MysteryDetails></MysteryDetails></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/sciFi/${params.id}`)
      },
      {
        path: '/borrow/:id',
        element: <PrivateRoute><Borrow></Borrow></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/allBooks/${params.id}`)
      },
      {
        path: '/borrowManga/:id',
        element: <PrivateRoute><BorrowManga></BorrowManga></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/manga/${params.id}`)
      },
      {
        path: '/borrowHistory/:id',
        element: <PrivateRoute><BorrowHistory></BorrowHistory></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/history/${params.id}`)
      },
      {
        path: '/borrowMystery/:id',
        element: <PrivateRoute><BorrowMystery></BorrowMystery></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/mystery/${params.id}`)
      },
      {
        path: '/borrowSciFi/:id',
        element: <PrivateRoute><BorrowSciFi></BorrowSciFi></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/sciFi/${params.id}`)
      },
      {
        path: '/borrowedBooks',
        element: <PrivateRoute><B_Books></B_Books></PrivateRoute>,
        loader: () => fetch('https://gen-library-server.vercel.app/borrowedBooks')
      },
      {
        path: '/manga',
        element: <PrivateRoute><Manga></Manga></PrivateRoute>,
        loader: () => fetch('https://gen-library-server.vercel.app/manga')
      },
      {
        path: '/history',
        element: <PrivateRoute><History></History></PrivateRoute>,
        loader: () => fetch('https://gen-library-server.vercel.app/history')
      },
      {
        path: '/mystery',
        element: <PrivateRoute><Mystery></Mystery></PrivateRoute>,
        loader: () => fetch('https://gen-library-server.vercel.app/mystery')
      },
      {
        path: '/sciFi',
        element: <PrivateRoute><SciFi></SciFi></PrivateRoute>,
        loader: () => fetch('https://gen-library-server.vercel.app/sciFi')
      },
      {
        path: '/update/:id',
        element: <PrivateRoute><Update></Update></PrivateRoute>,
        loader: ({params}) => fetch(`https://gen-library-server.vercel.app/allBooks/${params.id}`)
      },
    ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
)
