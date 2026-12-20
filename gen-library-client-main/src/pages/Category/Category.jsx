import { useParams } from "react-router-dom";
import PropTypes from "prop-types";
import BookCard from "../../components/BookCard";
import PageHeader from "../../components/PageHeader";
import { BookGrid, BookGridSkeleton, Empty, LoadError, WakingNotice } from "../../components/Async";
import { SHELVES } from "../../lib/shelves";
import { useFetch } from "../../lib/useFetch";
import { usePageTitle } from "../../lib/usePageTitle";
import { NotFound } from "../Error Page/Error";

const Shelf = ({ shelf }) => {
    usePageTitle(shelf.title);
    const { data, error, loading, slow, retry } = useFetch(`/${shelf.api}`);

    return (
        <div className="page">
            <PageHeader title={shelf.title}>{shelf.text}</PageHeader>
            <WakingNotice show={slow} />
            {loading && <BookGridSkeleton count={5} />}
            {error && <LoadError error={error} onRetry={retry} />}
            {data?.length === 0 && <Empty title="This shelf is empty">Check back soon.</Empty>}
            {data?.length > 0 && <BookGrid>{data.map(book => <BookCard key={book._id} book={book} />)}</BookGrid>}
        </div>
    );
};

Shelf.propTypes = { shelf: PropTypes.object.isRequired };

const Category = () => {
    const { slug } = useParams();
    const shelf = SHELVES.find(item => item.slug === slug);
    return shelf ? <Shelf shelf={shelf} /> : <NotFound />;
};

export default Category;
