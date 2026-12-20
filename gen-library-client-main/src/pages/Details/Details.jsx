import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BookCover from "../../components/BookCover";
import { Rating, Stock } from "../../components/BookMeta";
import { LoadError, WakingNotice } from "../../components/Async";
import { useAuth } from "../../authproviders/AuthContext";
import { formatDate } from "../../lib/dates";
import { useFetch } from "../../lib/useFetch";
import { usePageTitle } from "../../lib/usePageTitle";
import BorrowModal from "./BorrowModal";

const Skeleton = () => (
    <div className="grid gap-10 md:grid-cols-[minmax(0,18rem)_1fr]" aria-hidden="true">
        <div className="skeleton aspect-[2/3] w-full bg-base-300" />
        <div className="space-y-4">
            <div className="skeleton h-12 w-3/4 bg-base-300" />
            <div className="skeleton h-5 w-1/3 bg-base-300" />
            <div className="skeleton h-40 w-full bg-base-300" />
        </div>
    </div>
);

const Details = () => {
    const { id } = useParams();
    const { access } = useAuth();
    const { data: book, error, loading, slow, retry, refresh, setData } = useFetch(`/books/${id}`);
    const { data: loans, setData: setLoans, refresh: refreshLoans } = useFetch("/borrowedBooks");
    const [borrowing, setBorrowing] = useState(false);
    usePageTitle(book?.name || "Book details");

    // Keeps the copy count current when a reader comes back to this tab.
    useEffect(() => {
        window.addEventListener("focus", refresh);
        return () => window.removeEventListener("focus", refresh);
    }, [refresh]);

    const loan = loans?.find(item => item.service === id);

    const handleBorrowed = ({ insertedId, quantity, date }) => {
        setData(current => ({ ...current, quantity }));
        setLoans(current => [...(current || []), { _id: insertedId, service: id, date }]);
        setBorrowing(false);
    };

    return (
        <div className="page pt-10">
            <WakingNotice show={slow} />
            {loading && <Skeleton />}
            {error && <LoadError error={error} onRetry={retry} />}
            {book && (
                <article className="grid gap-8 md:grid-cols-[minmax(0,18rem)_1fr] lg:gap-14">
                    <BookCover src={book.image} name={book.name} author={book.author} className="mx-auto w-full max-w-[16rem] shadow-2xl md:max-w-none" />
                    <div className="min-w-0">
                        <h1 className="break-words text-4xl sm:text-5xl">{book.name}</h1>
                        <p className="muted mt-2 text-xl">{book.author}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                            <Rating value={book.rating} />
                            <span aria-live="polite"><Stock quantity={book.quantity} /></span>
                            <span className="text-sm">{book.category}</span>
                        </div>
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                            {loan ? (
                                <>
                                    <Link to="/borrowed-books" className="btn btn-primary">See your borrowed books</Link>
                                    <p>{loan.date ? `You have this book until ${formatDate(loan.date)}.` : "You have this book."}</p>
                                </>
                            ) : (
                                <button type="button" className="btn btn-primary" disabled={book.quantity < 1} onClick={() => setBorrowing(true)}>
                                    {book.quantity < 1 ? "No copies available" : "Borrow this book"}
                                </button>
                            )}
                            {access?.canManage && <Link to={`/update-book/${id}`} className="btn btn-ghost">Edit book</Link>}
                        </div>
                        <div className="mt-10 max-w-[65ch] space-y-5 border-t border-white/10 pt-8 leading-relaxed">
                            <p className="break-words font-serif text-xl leading-relaxed">{book.description}</p>
                            <p className="whitespace-pre-line break-words text-base-content/85">{book.text}</p>
                        </div>
                    </div>
                </article>
            )}
            {borrowing && book && (
                <BorrowModal
                    book={book}
                    onClose={() => setBorrowing(false)}
                    onBorrowed={handleBorrowed}
                    onRejected={() => { refresh(); refreshLoans(); }}
                />
            )}
        </div>
    );
};

export default Details;
