import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../authproviders/AuthProvider";
import BorrowedCard from "../../utility/BorrowedCard";
import Swal from 'sweetalert2'

const B_Books = () => {

    useEffect(() => {
        document.title = "GL | Borrowed Books"
    }, []);

    const { user } = useContext(AuthContext);
    const [borrowed, setBorrowed] = useState([]);

    const url = `https://gen-library-server.vercel.app/borrowedBooks?email=${user?.email}`;
    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(data => setBorrowed(data))
    }, [])

    const handleReturn = id => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'Are you sure you want to return the book?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, return it!',
            cancelButtonText: 'No, keep it'
        }).then((result) => {
            if (result.isConfirmed) {
                // If user confirms, proceed with the return action
                fetch(`https://gen-library-server.vercel.app/borrowedBooks/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount > 0) {
                            Swal.fire(
                                'Returned!',
                                'Book returned successfully!',
                                'success'
                            );
                            const remaining = borrowed.filter(book => book._id !== id);
                            setBorrowed(remaining);
                        }
                    })
            } else {
                // If user cancels, do nothing or show a message
                console.log('Cancelled returning the book');
            }
        });
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-8 mt-[100px] lg:m-auto ml-[50px]">
            {
                borrowed.map(book => <BorrowedCard
                    key={book._id}
                    book={book}
                    handleReturn={handleReturn}
                ></BorrowedCard>)
            }
        </div>
    );
};

export default B_Books;