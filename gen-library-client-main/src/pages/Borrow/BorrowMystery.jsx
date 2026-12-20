import { useContext, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { AuthContext } from "../../authproviders/AuthProvider";
import { useLoaderData } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';

const BorrowMystery = () => {
    useEffect(() => {
        document.title = "GL | Borrow Modal"
    }, []);

    const book = useLoaderData();
    const { _id, name, quantity, image, category, rating } = book;
    const { user } = useContext(AuthContext);

    const handleSubmit = event => {
        event.preventDefault();

        const form = event.target;
        const userName = form.userName.value;
        const date = form.date.value;
        const email = user?.email;
        const borrow = {
            customerName: userName,
            name,
            category,
            rating,
            email,
            date,
            image,
            service: _id,
            quantity,
        }

        console.log(borrow);

        fetch('https://gen-library-server.vercel.app/borrowedBooks', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(borrow)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    toast('Book Borrowed Successfully')
                }
            })
    }

    return (
        <div>
            <div className="bg-white p-[40px] mb-[50px] text-black">
                <div className="text-center mb-[100px]">
                    <h1 className="text-5xl font-bold">Borrow Book: {name}</h1>
                    <img src={image} className="m-auto mt-[40px] h-[500px]" alt={name} />
                </div>
                <section>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">User Name</span>
                                </label>
                                <input type="text" defaultValue={user?.displayName} name="userName" className="input input-bordered" />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Date</span>
                                </label>
                                <input type="date" name="date" className="input input-bordered" />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input type="text" name="email" defaultValue={user?.email} placeholder="email" className="input input-bordered" />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Quantity</span>
                                </label>
                                <input type="text" defaultValue={quantity} className="input input-bordered" disabled />
                            </div>
                        </div>
                        <div className="form-control mt-6">
                            <input className="btn bg-orange-500 hover:bg-transparent border-orange-500 hover:border-orange-500 text-white hover:text-orange-500" type="submit" value="Order Confirm" />
                        </div>
                    </form>
                </section>
            </div>
            <ToastContainer />
        </div>
    );
};

export default BorrowMystery;