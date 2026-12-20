import PropTypes from "prop-types";
import { FaStar } from "react-icons/fa";

export const Rating = ({ value }) => (value > 0 ? (
    <span className="inline-flex items-center gap-1 text-sm font-medium text-gold">
        <FaStar aria-hidden="true" />
        <span className="sr-only">Rated</span>
        {value}
        <span className="sr-only">out of 5</span>
    </span>
) : <span className="muted text-sm">Not rated</span>);

export const Stock = ({ quantity }) => (quantity > 0 ? (
    <span className="text-sm text-success">{quantity} available</span>
) : <span className="text-sm text-error">None available</span>);

Rating.propTypes = { value: PropTypes.number };
Stock.propTypes = { quantity: PropTypes.number };
