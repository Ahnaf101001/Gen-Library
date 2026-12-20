import { Link } from "react-router-dom";

const RightSide = () => {
    return (
        <div>
            <div className="hero min-h-screen bg-base-200">
                <div className="hero-content flex-col p-[10px]">
                    <img src="https://i.ibb.co/2jQh20m/7844347.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">News!!</h1>
                        <p className="py-6 text-xl">Stay up to date</p>
                        <Link to='/news'>
                            <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Get Started</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RightSide;