import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../authproviders/AuthContext";

const LINKS = [
    { to: "/", label: "Home" },
    { to: "/all-books", label: "All books" },
    { to: "/borrowed-books", label: "Borrowed books" },
    { to: "/add-book", label: "Add book", manage: true },
    { to: "/news", label: "News" },
    { to: "/events", label: "Events" },
];

const Avatar = () => {
    const { user } = useAuth();
    const [failed, setFailed] = useState(null);
    const initial = (user.displayName || user.email || "?").charAt(0).toUpperCase();
    return user.photoURL && failed !== user.photoURL ? (
        <img
            src={user.photoURL}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setFailed(user.photoURL)}
            className="h-9 w-9 rounded-full object-cover"
        />
    ) : (
        <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-base-300 font-semibold">{initial}</span>
    );
};

const NavBar = () => {
    const { user, loading, access, logOut } = useAuth();
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => setOpen(false), [location]);

    const handleLogOut = async () => {
        try {
            await logOut();
            navigate("/");
            toast.info("You're logged out.");
        } catch {
            toast.error("We couldn't log you out. Please try again.");
        }
    };

    const links = LINKS.filter(link => !link.manage || !access || access.canManage).map(({ to, label }) => (
        <li key={to}>
            <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                    `block whitespace-nowrap rounded-btn px-3 py-2 text-[0.95rem] transition-colors ${isActive
                        ? "bg-primary/15 font-medium text-primary"
                        : "text-base-content/80 hover:bg-white/5 hover:text-base-content"}`}
            >
                {label}
            </NavLink>
        </li>
    ));

    return (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-base-100/85 backdrop-blur-md">
            <div className="page flex h-16 items-center gap-4">
                <Link to="/" className="flex items-center gap-2.5">
                    <img src="/favicon-32x32.png" alt="" className="h-8 w-8" />
                    <span className="whitespace-nowrap font-serif text-2xl">Gen Library</span>
                </Link>
                <nav aria-label="Main" className="ml-4 hidden flex-1 lg:block">
                    <ul className="flex gap-1">{links}</ul>
                </nav>
                <div className="ml-auto flex items-center gap-3">
                    {user && (
                        <>
                            <div className="flex items-center gap-2.5">
                                <Avatar />
                                <div className="hidden max-w-[10rem] leading-tight sm:block">
                                    <p className="truncate text-sm font-medium">{user.displayName || user.email}</p>
                                    {access?.role && (
                                        <p className={`text-xs ${access.role === "admin" ? "text-gold" : "muted"}`}>
                                            {access.role === "admin" ? "Admin" : "Member"}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <button type="button" onClick={handleLogOut} className="btn btn-ghost btn-sm hidden lg:inline-flex">Log out</button>
                        </>
                    )}
                    {!user && !loading && <Link to="/login" className="btn btn-primary btn-sm">Log in</Link>}
                    <button
                        type="button"
                        className="btn btn-square btn-ghost btn-sm lg:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen(!open)}
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                        </svg>
                    </button>
                </div>
            </div>
            {open && (
                <nav id="mobile-menu" aria-label="Main" className="border-t border-white/10 bg-base-100 lg:hidden">
                    <ul className="page space-y-1 py-3">
                        {links}
                        {user && (
                            <li>
                                <button type="button" onClick={handleLogOut} className="w-full rounded-btn px-3 py-2 text-left text-base-content/80 hover:bg-white/5">
                                    Log out
                                </button>
                            </li>
                        )}
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default NavBar;
