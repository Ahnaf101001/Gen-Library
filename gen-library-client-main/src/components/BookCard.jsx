import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import BookCover from "./BookCover";
import { Rating, Stock } from "./BookMeta";

const BookCard = ({ book }) => (
    <Link
        to={`/book/${book._id}`}
        className="glass-card group flex flex-col p-3 transition-colors hover:border-primary/50 hover:bg-white/[0.08]"
    >
        <BookCover src={book.image} name={book.name} author={book.author} />
        <h3 className="mt-3 line-clamp-2 break-words text-lg leading-snug group-hover:text-primary">{book.name}</h3>
        <p className="muted mt-0.5 line-clamp-1 text-sm">{book.author}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-3">
            <Rating value={book.rating} />
            <Stock quantity={book.quantity} />
        </div>
    </Link>
);

BookCard.propTypes = {
    book: PropTypes.object.isRequired,
};

export default BookCard;
