import { useEffect } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const HistoryDetails = () => {

    useEffect(() => {
        document.title = "GL | Details"
    }, []);

    const book = useLoaderData();
    const { _id, name, author, quantity, rating, category, description, image, text } = book;

    return (
        <div>
            <ToastContainer />
            <div className="bg-white p-[40px] mb-[50px] text-black">
                <div className="text-center mb-[100px]">
                    <h1 className="text-5xl font-bold">Book Details</h1>
                </div>
                <section className="grid lg:grid-cols-3 justify-between mb-[100px]">
                    <div className="flex flex-col gap-8 col-span-2">
                        <div>
                            <h1 className="text-3xl font-bold">{name}</h1>
                        </div>
                        <div className="flex flex-col gap-4">
                            <p className="text-xl"><span className="font-bold">Name: </span>{name}</p>
                            <p className="text-xl"><span className="font-bold">Author: </span>{author}</p>
                            <p className="text-xl"><span className="font-bold">Quantity: </span>{quantity}</p>
                            <p className="text-xl"><span className="font-bold">Rating: </span>{rating}</p>
                            <p className="text-xl"><span className="font-bold">Category: </span>{category}</p>
                            <p className="text-xl"><span className="font-bold">Description: </span>{description}</p>
                            <p className="text-xl"><span className="font-bold">Text: </span>{text}</p>
                        </div>
                    </div>
                    <div className="col-span-1">
                        <img className='w-full' src={image} alt={name} />
                    </div>
                </section>
                <div className="text-center">
                    <Link to={`/borrowHistory/${_id}`}>
                        <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Borrow</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HistoryDetails;