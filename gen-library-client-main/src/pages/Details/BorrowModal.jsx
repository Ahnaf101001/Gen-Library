import { useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import Modal from "../../components/Modal";
import { useAuth } from "../../authproviders/AuthContext";
import { api } from "../../lib/api";
import { MAX_LOAN_DAYS, dateInDays, daysUntil, formatDate } from "../../lib/dates";

const BorrowModal = ({ book, onClose, onBorrowed, onRejected }) => {
    const { user } = useAuth();
    const [name, setName] = useState(user.displayName || "");
    const [date, setDate] = useState(dateInDays(14));
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const submit = async event => {
        event.preventDefault();
        const days = daysUntil(date);
        if (!(days >= 1 && days <= MAX_LOAN_DAYS)) {
            setError(`Choose a return date from tomorrow to ${formatDate(dateInDays(MAX_LOAN_DAYS))}.`);
            return;
        }
        setError("");
        setSaving(true);
        try {
            const loan = await api("/borrowedBooks", {
                method: "POST",
                body: { bookId: book._id, date, customerName: name },
            });
            toast.success(`You borrowed ${book.name}. Return it by ${formatDate(date)}.`);
            onBorrowed(loan);
        } catch (failure) {
            setError(failure.message);
            setSaving(false);
            // The last copy may have just gone, so refresh what the page shows.
            onRejected();
        }
    };

    return (
        <Modal title={`Borrow ${book.name}`} onClose={onClose}>
            <form onSubmit={submit} noValidate className="mt-5 space-y-5">
                <p className="text-sm text-success" aria-live="polite">{book.quantity} {book.quantity === 1 ? "copy" : "copies"} available</p>
                <label className="block">
                    <span className="mb-1.5 block text-sm">Your name</span>
                    <input type="text" autoComplete="name" maxLength={100} value={name} onChange={event => setName(event.target.value)} className="input input-bordered w-full" />
                </label>
                <p className="muted text-sm">This loan will be saved to {user.email}.</p>
                <div>
                    <label htmlFor="return-date" className="mb-1.5 block text-sm">Return date</label>
                    <input
                        id="return-date"
                        type="date"
                        required
                        min={dateInDays(1)}
                        max={dateInDays(MAX_LOAN_DAYS)}
                        value={date}
                        onChange={event => { setDate(event.target.value); setError(""); }}
                        aria-invalid={Boolean(error)}
                        aria-describedby="borrow-error"
                        className={`input input-bordered w-full ${error ? "input-error" : ""}`}
                    />
                    <div className="mt-2 flex gap-2">
                        {[7, 14, 30].map(days => (
                            <button key={days} type="button" aria-pressed={date === dateInDays(days)} onClick={() => { setDate(dateInDays(days)); setError(""); }} className={`btn btn-xs ${date === dateInDays(days) ? "btn-primary" : ""}`}>
                                {days} days
                            </button>
                        ))}
                    </div>
                    <p id="borrow-error" role="alert" className="mt-2 text-sm text-error">{error}</p>
                </div>
                <button type="submit" disabled={saving || book.quantity < 1} className="btn btn-primary w-full">
                    {saving && <span className="loading loading-spinner loading-sm" />}
                    {saving ? "Borrowing" : "Borrow book"}
                </button>
            </form>
        </Modal>
    );
};

BorrowModal.propTypes = {
    book: PropTypes.object.isRequired,
    onClose: PropTypes.func.isRequired,
    onBorrowed: PropTypes.func.isRequired,
    onRejected: PropTypes.func.isRequired,
};

export default BorrowModal;
