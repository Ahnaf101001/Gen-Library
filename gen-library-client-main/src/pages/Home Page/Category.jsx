import { Link } from "react-router-dom";

const Category = () => {
    return (
        <div>
            <div className="flex flex-col gap-[24px] mb-[50px] items-center">
                <h1 className="text-7xl">Books Category</h1>
                <p className="text-3xl">Here are the book categories and to get started.</p>
            </div>
            <div className="flex flex-col gap-[50px]">
                <section>
                    <div className="hero h-full bg-yellow-500">
                        <div className="hero-content flex-col lg:flex-row">
                            <img src="https://i.ibb.co/R6s4bwt/One-Piece.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                            <div className="text-white">
                                <h1 className="text-5xl font-bold">Manga and Comics!!!</h1>
                                <p className="py-6">Enter the world of manga and comics where fiction and fantasy becomes reality.</p>
                                <Link to='/manga'>
                                    <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Get Started</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="hero h-full bg-violet-500">
                        <div className="hero-content flex-col lg:flex-row-reverse">
                            <img src="https://i.ibb.co/1ZmZYDr/Dune.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                            <div className="text-white">
                                <h1 className="text-5xl font-bold">Sci-Fi and Fantasy!</h1>
                                <p className="py-6">Enter the world of tomorrow where the IMPOSSIBLE is the new NORMAL.</p>
                                <Link to='/sciFi'>
                                    <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Get Started</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="hero h-full bg-red-500">
                        <div className="hero-content flex-col lg:flex-row-reverse">
                            <img src="https://i.ibb.co/M18bpDj/The-Art-of-War.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                            <div className="text-white">
                                <h1 className="text-5xl font-bold">History!</h1>
                                <p className="py-6">Visit the historical events through the eyes of writings of the historical writers and such!</p>
                                <Link to='/history'>
                                    <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Get Started</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="hero h-full bg-black">
                        <div className="hero-content flex-col lg:flex-row">
                            <img src="https://i.ibb.co/MkfYcvC/The-Great-Gatsby.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                            <div className="text-white">
                                <h1 className="text-5xl font-bold">Mystery and Horror!!!</h1>
                                <p className="py-6">Enter the world of mystery and horror through the bone chilling narrations of the writers.</p>
                                <Link to='/mystery'>
                                    <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Get Started</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Category;