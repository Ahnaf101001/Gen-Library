import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "../shared/Footer";
import NavBar from "../shared/NavBar";
import PageSpinner from "../components/PageSpinner";

const Root = () => (
    <div className="flex min-h-screen flex-col">
        <a href="#main" className="btn btn-primary btn-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
            Skip to content
        </a>
        <NavBar />
        <main id="main" className="flex-1 pb-20">
            <Suspense fallback={<PageSpinner />}>
                <Outlet />
            </Suspense>
        </main>
        <Footer />
        <ScrollRestoration />
        <ToastContainer theme="dark" position="bottom-right" autoClose={4500} />
    </div>
);

export default Root;
