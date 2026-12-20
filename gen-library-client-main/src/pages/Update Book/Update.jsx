import { useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Update = () => {

    useEffect(() => {
        document.title = "GL | Update Book"
    }, []);

    const updateBook = useLoaderData()
    const { _id, name, author, quantity, rating, category, description, image, text } = updateBook;

    const handleUpdateBook = event => {
        event.preventDefault();

        const form = event.target;
        const name = form.name.value;
        const author = form.author.value;
        const quantity = form.quantity.value;
        const rating = form.rating.value;
        const category = form.category.value;
        const description = form.description.value;
        const text = form.text.value;
        const image = form.image.value;

        const updateBook = { _id, name, author, quantity, rating, category, description, image, text };
        console.log(updateBook);

        fetch(`https://gen-library-server.vercel.app/allBooks/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateBook)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount > 0) {
                    toast('Book Updated Successfully!')
                }
            })
    }

    return (
        <div className="lg:w-[1320px] lg:h-[878px] m-auto flex flex-col gap-[50px]">
            <ToastContainer />
            <section className="m-auto p-[70px] flex flex-col gap-[32px] bg-[#F4F3F0]">
                <h1 className="text-6xl text-orange-500 text-center">Update Book</h1>
                <form onSubmit={handleUpdateBook} className="lg:w-[1096px] m-auto">
                    <div className="flex justify-between">
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Book Name</span>
                            </label>
                            <input type="text" name="name" defaultValue={name} placeholder="Book Name" className="input input-bordered" required />
                        </div>
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Author Name</span>
                            </label>
                            <input type="text" name="author" defaultValue={author} placeholder="Author Name" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Quantity of the book</span>
                            </label>
                            <input type="text" name="quantity" defaultValue={quantity} placeholder="Quantity of the book" className="input input-bordered" required />
                        </div>
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Rating</span>
                            </label>
                            <input type="text" name="rating" defaultValue={rating} placeholder="Rating" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Category</span>
                            </label>
                            <input type="text" name="category" defaultValue={category} placeholder="Category" className="input input-bordered" required />
                        </div>
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Short description</span>
                            </label>
                            <input type="text" name="description" defaultValue={description} placeholder="Short description" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Some contents/texts about the book</span>
                            </label>
                            <input type="text" name="text" defaultValue={text} placeholder="Some contents/texts about the book" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Image</span>
                            </label>
                            <input type="text" name="image" defaultValue={image} placeholder="Image" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="mt-[24px] text-center">
                        <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Update Book</button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default Update;