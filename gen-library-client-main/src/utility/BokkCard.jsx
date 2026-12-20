import { Link } from "react-router-dom";
import PropTypes from 'prop-types';

const BokkCard = ({ book }) => {

    const { _id, image, name, author, category, rating } = book;

    return (
        <div>
            <div className="card w-96 bg-white">
                <figure><img src={image} alt={name} /></figure>
                <div className="card-body">
                    <h2 className="card-title text-black">Name: {name}</h2>
                    <p className="text-black">Author: {author}</p>
                    <p className="text-black">Category: {category}</p>
                    <p className="text-black">Rating: {rating}</p>
                    <div className="card-actions justify-between">
                        <Link to={`/update/${_id}`}>
                            <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Update</button>
                        </Link>
                        <Link to={`/details/${_id}`}>
                            <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BokkCard;

BokkCard.propTypes = {
    book: PropTypes.object.isRequired,
}