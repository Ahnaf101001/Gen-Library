import PropTypes from "prop-types";
import { Navigate, useParams } from "react-router-dom";

const RedirectWithId = ({ to }) => <Navigate to={`${to}/${useParams().id}`} replace />;

RedirectWithId.propTypes = { to: PropTypes.string.isRequired };

const pages = {
    "/allBooks": "/all-books",
    "/addBook": "/add-book",
    "/borrowedBooks": "/borrowed-books",
    "/manga": "/category/manga",
    "/sciFi": "/category/sci-fi",
    "/history": "/category/history",
    "/mystery": "/category/mystery",
};

const bookPages = [
    "/details", "/mangaDetails", "/historyDetails", "/mysteryDetails", "/sciFiDetails",
    "/borrow", "/borrowManga", "/borrowHistory", "/borrowMystery", "/borrowSciFi",
];

// Links shared before the routes were renamed still work.
export default [
    ...Object.entries(pages).map(([path, to]) => ({ path, element: <Navigate to={to} replace /> })),
    ...bookPages.map(path => ({ path: `${path}/:id`, element: <RedirectWithId to="/book" /> })),
    { path: "/update/:id", element: <RedirectWithId to="/update-book" /> },
];
