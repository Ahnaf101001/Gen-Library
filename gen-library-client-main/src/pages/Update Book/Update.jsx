import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../authproviders/AuthContext";
import BookForm from "../../components/BookForm";
import ManagerOnly from "../../components/ManagerOnly";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { LoadError, WakingNotice } from "../../components/Async";
import { api } from "../../lib/api";
import { useFetch } from "../../lib/useFetch";
import { usePageTitle } from "../../lib/usePageTitle";

const Update = () => {
    usePageTitle("Update book");
    const { id } = useParams();
    const { access } = useAuth();
    const navigate = useNavigate();
    const { data: book, error, loading, slow, retry } = useFetch(`/books/${id}`);
    const [confirming, setConfirming] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleUpdate = async values => {
        try {
            await api(`/allBooks/${id}`, { method: "PUT", body: values });
            toast.success(`${values.name} is updated.`);
            navigate(`/book/${id}`);
        } catch (failure) {
            toast.error(failure.message);
        }
    };

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await api(`/allBooks/${id}`, { method: "DELETE" });
            toast.success(`${book.name} is deleted.`);
            navigate("/all-books");
        } catch (failure) {
            toast.error(failure.message);
            setDeleting(false);
            setConfirming(false);
        }
    };

    return (
        <div className="page">
            <PageHeader title="Update book">{book?.name}</PageHeader>
            <ManagerOnly>
                <WakingNotice show={slow} />
                {loading && <div className="skeleton h-96 w-full bg-base-300" aria-hidden="true" />}
                {error && <LoadError error={error} onRetry={retry} />}
                {book && (
                    <BookForm key={id} book={book} submitLabel="Save changes" onSubmit={handleUpdate}>
                        {access?.canDelete && (
                            <button type="button" className="btn btn-ghost text-error" onClick={() => setConfirming(true)}>Delete book</button>
                        )}
                    </BookForm>
                )}
                {confirming && (
                    <Modal title={`Delete ${book.name}?`} onClose={() => setConfirming(false)}>
                        <p className="muted mt-3">This removes it from the catalog for everyone. You can&apos;t undo it.</p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>Keep book</button>
                            <button type="button" className="btn btn-error" disabled={deleting} onClick={handleDelete}>Delete book</button>
                        </div>
                    </Modal>
                )}
            </ManagerOnly>
        </div>
    );
};

export default Update;
