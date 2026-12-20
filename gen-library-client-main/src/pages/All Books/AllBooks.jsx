import { useMemo } from "react";
import PropTypes from "prop-types";
import { Link, useSearchParams } from "react-router-dom";
import { MdGridView, MdTableRows } from "react-icons/md";
import BookCard from "../../components/BookCard";
import BookCover from "../../components/BookCover";
import PageHeader from "../../components/PageHeader";
import { Rating, Stock } from "../../components/BookMeta";
import { BookGrid, BookGridSkeleton, Empty, LoadError, WakingNotice } from "../../components/Async";
import { useAuth } from "../../authproviders/AuthContext";
import { useFetch } from "../../lib/useFetch";
import { usePageTitle } from "../../lib/usePageTitle";

// A book can list several categories, such as "Dystopian Fiction / Sci-Fi".
const categoriesOf = book => String(book.category || "").split("/").map(part => part.trim()).filter(Boolean);

const SORTS = {
    title: (a, b) => a.name.localeCompare(b.name),
    author: (a, b) => a.author.localeCompare(b.author),
    rating: (a, b) => b.rating - a.rating,
    stock: (a, b) => b.quantity - a.quantity,
};

const BookTable = ({ books, canManage }) => (
    <div className="glass-card overflow-x-auto">
        <table className="table">
            <thead>
                <tr className="border-white/10 text-sm text-base-content/70">
                    <th scope="col">Book</th>
                    <th scope="col">Category</th>
                    <th scope="col">Rating</th>
                    <th scope="col">Copies</th>
                    {canManage && <th scope="col"><span className="sr-only">Edit</span></th>}
                </tr>
            </thead>
            <tbody>
                {books.map(book => (
                    <tr key={book._id} className="border-white/10 hover:bg-white/5">
                        <td>
                            <Link to={`/book/${book._id}`} className="group flex min-w-[13rem] items-center gap-4">
                                <div className="w-10 shrink-0 overflow-hidden text-[0px]"><BookCover src={book.image} name={book.name} author={book.author} /></div>
                                <span>
                                    <span className="block font-serif text-base group-hover:text-primary">{book.name}</span>
                                    <span className="muted">{book.author}</span>
                                </span>
                            </Link>
                        </td>
                        <td>{book.category}</td>
                        <td className="whitespace-nowrap"><Rating value={book.rating} /></td>
                        <td className="whitespace-nowrap"><Stock quantity={book.quantity} /></td>
                        {canManage && <td><Link to={`/update-book/${book._id}`} className="link link-primary" aria-label={`Edit ${book.name}`}>Edit</Link></td>}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

BookTable.propTypes = {
    books: PropTypes.array.isRequired,
    canManage: PropTypes.bool,
};

const AllBooks = () => {
    usePageTitle("All books");
    const { access } = useAuth();
    const { data, error, loading, slow, retry } = useFetch("/allBooks");

    // Filters live in the URL, so a search survives a refresh and can be shared.
    const [params, setParams] = useSearchParams();
    const search = params.get("q") || "";
    const category = params.get("category") || "";
    const available = params.get("available") === "1";
    const sort = Object.hasOwn(SORTS, params.get("sort")) ? params.get("sort") : "title";
    const table = params.get("view") === "table";
    const set = (key, value) => setParams(current => {
        if (value) current.set(key, value);
        else current.delete(key);
        return current;
    }, { replace: true, preventScrollReset: true });

    const categories = useMemo(
        () => [...new Set((data || []).flatMap(categoriesOf))].sort((a, b) => a.localeCompare(b)),
        [data],
    );
    const books = useMemo(() => {
        const term = search.trim().toLowerCase();
        return (data || [])
            .filter(book => !term || `${book.name} ${book.author}`.toLowerCase().includes(term))
            .filter(book => !category || categoriesOf(book).includes(category))
            .filter(book => !available || book.quantity > 0)
            .sort(SORTS[sort]);
    }, [data, search, category, available, sort]);

    return (
        <div className="page">
            <PageHeader title="All books" />
            <div className="mb-6 flex flex-wrap items-center gap-3">
                <input
                    type="search"
                    aria-label="Search by title or author"
                    placeholder="Search by title or author"
                    value={search}
                    onChange={event => set("q", event.target.value)}
                    className="input input-bordered w-full bg-base-200 sm:w-72"
                />
                <select aria-label="Category" value={category} onChange={event => set("category", event.target.value)} className="select select-bordered min-w-0 flex-1 basis-[45%] bg-base-200 sm:basis-auto sm:max-w-[13rem]">
                    <option value="">All categories</option>
                    {categories.map(item => <option key={item}>{item}</option>)}
                </select>
                <select aria-label="Sort by" value={sort} onChange={event => set("sort", event.target.value)} className="select select-bordered min-w-0 flex-1 basis-[45%] bg-base-200 sm:basis-auto sm:max-w-[11rem]">
                    <option value="title">Title</option>
                    <option value="author">Author</option>
                    <option value="rating">Highest rated</option>
                    <option value="stock">Most copies</option>
                </select>
                <label className="flex cursor-pointer items-center gap-2 py-2">
                    <input type="checkbox" checked={available} onChange={event => set("available", event.target.checked && "1")} className="toggle toggle-primary toggle-sm" />
                    Available only
                </label>
                <div className="join ml-auto" role="group" aria-label="Layout">
                    <button type="button" aria-label="Grid" aria-pressed={!table} onClick={() => set("view", "")} className={`btn btn-sm join-item ${table ? "" : "btn-primary"}`}><MdGridView size={18} /></button>
                    <button type="button" aria-label="Table" aria-pressed={table} onClick={() => set("view", "table")} className={`btn btn-sm join-item ${table ? "btn-primary" : ""}`}><MdTableRows size={18} /></button>
                </div>
            </div>

            <WakingNotice show={slow} />
            {loading && <BookGridSkeleton />}
            {error && <LoadError error={error} onRetry={retry} />}
            {data && <p role="status" className="muted mb-4 text-sm">{books.length === data.length ? `${data.length} books` : `${books.length} of ${data.length} books`}</p>}
            {data && books.length === 0 && (
                <Empty title="No books match">
                    <button type="button" className="link link-primary" onClick={() => setParams(table ? { view: "table" } : {})}>Clear search and filters</button>
                </Empty>
            )}
            {books.length > 0 && (table
                ? <BookTable books={books} canManage={access?.canManage} />
                : <BookGrid>{books.map(book => <BookCard key={book._id} book={book} />)}</BookGrid>)}
        </div>
    );
};

export default AllBooks;
