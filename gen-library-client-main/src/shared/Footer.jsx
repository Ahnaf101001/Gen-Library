import { Link } from "react-router-dom";

const Footer = () => (
    <footer className="border-t border-white/10 bg-base-200">
        <div className="page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <p className="font-serif text-xl">Gen Library</p>
                <p className="muted mt-1 text-sm">© {new Date().getFullYear()} Khan Industries Ltd.</p>
            </div>
            <nav aria-label="Footer">
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <li><Link className="link-hover link" to="/all-books">All books</Link></li>
                    <li><Link className="link-hover link" to="/news">News</Link></li>
                    <li><Link className="link-hover link" to="/events">Events</Link></li>
                </ul>
            </nav>
        </div>
    </footer>
);

export default Footer;
