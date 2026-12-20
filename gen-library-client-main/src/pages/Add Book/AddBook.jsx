import { useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const AddBook = () => {

    useEffect(() => {
        document.title = "GL | Add Book"
    }, []);

    const handleAddBook = event => {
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

        const addBook = { name, author, quantity, rating, category, description, image, text }
        console.log(addBook);

        fetch('https://gen-library-server.vercel.app/allBooks', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(addBook)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.insertedId) {
                    toast('Book Added Successfully')
                }
            })
    }

    return (
        <div className="lg:w-[1320px] lg:h-[878px] m-auto flex flex-col gap-[50px]">
            <ToastContainer />
            <section className="m-auto p-[70px] flex flex-col gap-[32px] bg-[#F4F3F0]">
                <h1 className="text-6xl text-orange-500 text-center">Add Book</h1>
                <form onSubmit={handleAddBook} className="lg:w-[1096px] m-auto">
                    <div className="flex lg:flex-row flex-col justify-between">
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Book Name</span>
                            </label>
                            <input type="text" name="name" placeholder="Book Name" className="input input-bordered" required />
                        </div>
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Author Name</span>
                            </label>
                            <input type="text" name="author" placeholder="Author Name" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex lg:flex-row flex-col justify-between">
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Quantity of the book</span>
                            </label>
                            <input type="text" name="quantity" placeholder="Quantity of the book" className="input input-bordered" required />
                        </div>
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Rating</span>
                            </label>
                            <input type="text" name="rating" placeholder="Rating" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex lg:flex-row flex-col justify-between">
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Category</span>
                            </label>
                            <input type="text" name="category" placeholder="Category" className="input input-bordered" required />
                        </div>
                        <div className="form-control lg:w-[536px]">
                            <label className="label">
                                <span className="label-text">Short description</span>
                            </label>
                            <input type="text" name="description" placeholder="Short description" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex lg:flex-row flex-col justify-between">
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Some contents/texts about the book</span>
                            </label>
                            <input type="text" name="text" placeholder="Some contents/texts about the book" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="flex lg:flex-row flex-col justify-between">
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Image</span>
                            </label>
                            <input type="text" name="image" placeholder="Image" className="input input-bordered" required />
                        </div>
                    </div>
                    <div className="mt-[24px] text-center">
                        <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Add Book</button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default AddBook;