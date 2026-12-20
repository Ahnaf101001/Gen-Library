import { toast } from "react-toastify";
import BookForm from "../../components/BookForm";
import ManagerOnly from "../../components/ManagerOnly";
import PageHeader from "../../components/PageHeader";
import { api } from "../../lib/api";
import { usePageTitle } from "../../lib/usePageTitle";

const AddBook = () => {
    usePageTitle("Add a book");

    const handleAdd = async book => {
        try {
            await api("/allBooks", { method: "POST", body: book });
            toast.success(`${book.name} is now in the catalog.`);
            return true;
        } catch (error) {
            toast.error(error.message);
            return false;
        }
    };

    return (
        <div className="page">
            <PageHeader title="Add a book" />
            <ManagerOnly>
                <BookForm submitLabel="Add book" onSubmit={handleAdd} />
            </ManagerOnly>
        </div>
    );
};

export default AddBook;
