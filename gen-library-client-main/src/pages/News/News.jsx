import { useEffect } from "react";

const News = () => {

    useEffect(() => {
        document.title = "GL | News"
    }, []);

    return (
        <div className="flex flex-col gap-[50px]">
            <div className="m-auto flex flex-col gap-4">
                <h1 className="text-7xl m-auto">News</h1>
                <p className="text-xl">Hot and spicy Breaking News!!</p>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/ypGqcSH/J-K-Rowling-Announces-New-Children-s-Book-Series.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">J.K. Rowling Announces New Children`s Book Series</h1>
                        <p className="py-6">The beloved author of the Harry Potter series, J.K. Rowling, surprised fans with the announcement of a new children`s book series. Titled `The Chronicles of Ara,` the series is said to delve into a magical world filled with adventure and mystery, captivating readers of all ages.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/8BJs018/Margaret-Atwood-Wins-Nobel-Prize-in-Literature.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Margaret Atwood Wins Nobel Prize in Literature</h1>
                        <p className="py-6">Renowned Canadian author Margaret Atwood has been awarded the Nobel Prize in Literature for her extraordinary contributions to literature. Atwood`s thought-provoking novels, including `The Handmaid`s Tale` and `Alias Grace,` have gained international acclaim for their exploration of complex themes and compelling narratives.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/ZJyRvks/George-R-R-Martin-Reveals-Progress-on-The-Winds-of-Winter.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">George R.R. Martin Reveals Progress on `The Winds of Winter`</h1>
                        <p className="py-6">Fans eagerly awaiting the next installment in the `A Song of Ice and Fire` series received an update from author George R.R. Martin. In a recent blog post, Martin shared insights into his progress on `The Winds of Winter,` expressing optimism about the book`s completion and hinting at the epic twists and turns awaiting readers in the highly anticipated novel.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/YNhY8fc/Sally-Rooney-s-Latest-Novel-Sparks-Controversy.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Sally Rooney`s Latest Novel Sparks Controversy</h1>
                        <p className="py-6">Acclaimed Irish author Sally Rooney`s latest novel, `The Lovers,` has sparked controversy among readers and critics alike. Delving into themes of love, betrayal, and power dynamics, Rooney`s unflinching portrayal of relationships has ignited heated debates about the nature of romance and morality in modern society.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/sCf7q0g/Stephen-King-Collaborates-with-Son-Owen-King-on-New-Thriller.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Stephen King Collaborates with Son Owen King on New Thriller</h1>
                        <p className="py-6">Master of horror Stephen King has joined forces with his son, author Owen King, to co-write a chilling new thriller titled `Bloodlines.` Set in a small New England town plagued by a series of mysterious disappearances, the novel promises to deliver the trademark suspense and supernatural elements that have made both Kings literary legends in their own right.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default News;