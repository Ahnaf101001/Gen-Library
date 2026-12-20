import PropTypes from 'prop-types';

const BorrowedCard = ({ book, handleReturn }) => {

    const { _id, image, name, category, rating } = book;

    return (
        <div>
            <div className="card w-96 bg-white">
                <figure><img src={image} alt={name} /></figure>
                <div className="card-body">
                    <h2 className="card-title text-black">Name: {name}</h2>
                    <p className="text-black">Category: {category}</p>
                    <p className="text-black">Rating: {rating}</p>
                    <button onClick={() => handleReturn(_id)} className='btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white'>Return</button>
                </div>
            </div>
        </div>
    );
};

export default BorrowedCard;

BorrowedCard.propTypes = {
    book: PropTypes.object.isRequired,
    handleReturn: PropTypes.object.isRequired,
}