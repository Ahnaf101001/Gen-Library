import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import CategoryBookCard from "../../utility/CategoryBookCard";

const Manga = () => {

    useEffect(() => {
        document.title = "GL | Manga and Comics"
    }, []);

    const [dataLength, setDataLength] = useState(4);

    const books = useLoaderData();

    return (
        <div>
            <h1 className="text-orange-500 text-7xl text-center">Manga and Comics</h1>
            <div className="flex m-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-8 mt-[100px] m-auto">
                    {
                        books.slice(0, dataLength).map(book => 
                            <CategoryBookCard
                            key={book._id}
                            book={book}
                            ></CategoryBookCard>
                        )
                    }
                </div>
            </div>
            <div className="text-center mt-5">
                <div className={dataLength === books.length ? "hidden" : ""}>
                    <button onClick={() => setDataLength(books.length)} className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">All Books</button>
                </div>
            </div>
        </div>
    );
};

export default Manga;