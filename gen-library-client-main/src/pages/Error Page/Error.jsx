import { Link, useRouteError } from "react-router-dom";
import { usePageTitle } from "../../lib/usePageTitle";

export const NotFound = () => {
    usePageTitle("Page not found");
    return (
        <div className="page flex min-h-[60vh] flex-col items-center justify-center text-center">
            <h1 className="text-4xl sm:text-5xl">We can&apos;t find that page</h1>
            <p className="muted mt-3">The link may be old, or the address may have a typo.</p>
            <Link to="/all-books" className="btn btn-primary mt-8">Browse all books</Link>
        </div>
    );
};

// Shown when a page crashes, or when its code is missing after a new deploy.
const ErrorPage = () => {
    usePageTitle("Something went wrong");
    console.error(useRouteError());
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
            <h1 className="text-4xl sm:text-5xl">This page stopped working</h1>
            <p className="muted mt-3">Reload to get the latest version, or go back to the home page.</p>
            <div className="mt-8 flex gap-3">
                <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
                <a href="/" className="btn btn-ghost">Go home</a>
            </div>
        </div>
    );
};

export default ErrorPage;
