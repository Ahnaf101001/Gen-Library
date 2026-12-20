import { useLoaderData } from "react-router-dom";
import HistoryBookCard from "../../utility/HistoryBookCard";
import { useEffect, useState } from "react";

const History = () => {
    
    useEffect(() => {
        document.title = "GL | History"
    }, []);

    const [dataLength, setDataLength] = useState(4);

    const books = useLoaderData();

    return (
        <div>
            <h1 className="text-orange-500 text-7xl text-center">History</h1>
            <div className="flex m-auto">
                <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-8 mt-[100px] m-auto">
                    {
                        books.slice(0, dataLength).map(book => 
                            <HistoryBookCard
                            key={book._id}
                            book={book}
                            ></HistoryBookCard>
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

export default History;