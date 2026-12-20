import { Link } from "react-router-dom";
import hero from "../../assets/optimized/hero.webp";
import { useAuth } from "../../authproviders/AuthContext";
import BookCard from "../../components/BookCard";
import { BookGrid, BookGridSkeleton, LoadError, WakingNotice } from "../../components/Async";
import { SHELVES } from "../../lib/shelves";
import { useFetch } from "../../lib/useFetch";
import { usePageTitle } from "../../lib/usePageTitle";

const TopRated = () => {
    const { data, error, loading, slow, retry } = useFetch("/allBooks");
    const books = [...(data || [])].sort((a, b) => b.rating - a.rating || b.quantity - a.quantity).slice(0, 5);

    return (
        <section className="page pt-20">
            <div className="mb-6 flex items-end justify-between gap-4">
                <h2 className="text-3xl sm:text-4xl">Highest rated</h2>
                <Link to="/all-books" className="link link-primary whitespace-nowrap">See all books</Link>
            </div>
            <WakingNotice show={slow} />
            {loading && <BookGridSkeleton count={5} />}
            {error && <LoadError error={error} onRetry={retry} />}
            {books.length > 0 && <BookGrid>{books.map(book => <BookCard key={book._id} book={book} />)}</BookGrid>}
        </section>
    );
};

const Home = () => {
    usePageTitle("Browse, borrow and track books");
    const { user } = useAuth();

    return (
        <>
            <section className="relative isolate overflow-hidden">
                <img src={hero} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-base-100 via-base-100/85 to-base-100/30" />
                <div className="page py-24 sm:py-32 lg:py-40">
                    <h1 className="max-w-2xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Find your next book and take it home</h1>
                    <p className="mt-6 max-w-xl text-lg text-base-content/85">
                        Search the catalog, see how many copies are in, and borrow for up to 30 days.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link to="/all-books" className="btn btn-primary">Browse all books</Link>
                        <Link to={user ? "/borrowed-books" : "/register"} className="btn btn-outline border-white/40 hover:border-white hover:bg-white/10 hover:text-base-content">
                            {user ? "See your borrowed books" : "Create an account"}
                        </Link>
                    </div>
                </div>
            </section>

            <TopRated />

            <section className="page pt-20">
                <h2 className="mb-6 text-3xl sm:text-4xl">Browse by shelf</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    {SHELVES.map(shelf => (
                        <Link key={shelf.slug} to={`/category/${shelf.slug}`} className="glass-card group flex gap-5 p-4 transition-colors hover:border-primary/50 hover:bg-white/[0.08]">
                            <img src={shelf.image} alt="" loading="lazy" className="aspect-[2/3] w-24 shrink-0 rounded-md object-cover sm:w-28" />
                            <div className="self-center">
                                <h3 className="text-2xl group-hover:text-primary">{shelf.title}</h3>
                                <p className="muted mt-2">{shelf.text}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Home;
