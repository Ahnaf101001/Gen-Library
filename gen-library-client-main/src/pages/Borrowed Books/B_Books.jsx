import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import BookCover from "../../components/BookCover";
import PageHeader from "../../components/PageHeader";
import { Empty, LoadError, WakingNotice } from "../../components/Async";
import { api } from "../../lib/api";
import { daysUntil, dueStatus, formatDate } from "../../lib/dates";
import { useFetch } from "../../lib/useFetch";
import { usePageTitle } from "../../lib/usePageTitle";

const summary = loans => {
    const days = loans.map(loan => daysUntil(loan.date)).filter(value => value !== null);
    const overdue = days.filter(value => value < 0).length;
    const soon = days.filter(value => value >= 0 && value <= 3).length;
    return [
        `${loans.length} ${loans.length === 1 ? "book" : "books"} on loan`,
        overdue && `${overdue} overdue`,
        soon && `${soon} due in the next 3 days`,
    ].filter(Boolean).join(", ");
};

// Earliest return date first, with undated older loans at the end.
const byDueDate = (a, b) => (a.date || "9999").localeCompare(b.date || "9999");

const B_Books = () => {
    usePageTitle("Borrowed books");
    const { data: loans, error, loading, slow, retry, setData } = useFetch("/borrowedBooks");
    const [returning, setReturning] = useState([]);

    const handleReturn = async loan => {
        setReturning(ids => [...ids, loan._id]);
        try {
            await api(`/borrowedBooks/${loan._id}`, { method: "DELETE" });
            setData(current => current.filter(item => item._id !== loan._id));
            toast.success(`You returned ${loan.name}.`);
        } catch (failure) {
            toast.error(failure.message);
        } finally {
            setReturning(ids => ids.filter(id => id !== loan._id));
        }
    };

    return (
        <div className="page">
            <PageHeader title="Borrowed books">{loans?.length > 0 && summary(loans)}</PageHeader>
            <WakingNotice show={slow} />
            {loading && (
                <div className="grid gap-4 lg:grid-cols-2" aria-hidden="true">
                    {[0, 1, 2, 3].map(item => <div key={item} className="skeleton h-40 bg-base-300" />)}
                </div>
            )}
            {error && <LoadError error={error} onRetry={retry} />}
            {loans?.length === 0 && (
                <Empty title="You have no books on loan">
                    <Link to="/all-books" className="btn btn-primary mt-4">Browse all books</Link>
                </Empty>
            )}
            {loans?.length > 0 && (
                <ul className="grid gap-4 lg:grid-cols-2">
                    {[...loans].sort(byDueDate).map(loan => {
                        const due = dueStatus(loan.date);
                        const busy = returning.includes(loan._id);
                        return (
                            <li key={loan._id} className="glass-card flex gap-4 p-4">
                                <BookCover src={loan.image} name={loan.name} author={loan.author} className="w-20 shrink-0 self-start sm:w-24" />
                                <div className="flex min-w-0 flex-1 flex-col">
                                    <h2 className="break-words text-xl leading-snug">
                                        <Link to={`/book/${loan.service}`} className="hover:text-primary">{loan.name}</Link>
                                    </h2>
                                    <p className="muted text-sm">{loan.author || loan.category}</p>
                                    {loan.date && <p className="mt-2 text-sm">Return by {formatDate(loan.date)}</p>}
                                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                                        <span className={`badge whitespace-nowrap ${due.tone}`}>{due.label}</span>
                                        <button type="button" className="btn btn-outline btn-primary btn-sm" disabled={busy} aria-label={`Return ${loan.name}`} onClick={() => handleReturn(loan)}>
                                            {busy ? "Returning" : "Return"}
                                        </button>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
};

export default B_Books;
