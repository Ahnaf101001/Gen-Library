import { Link } from "react-router-dom";

const LeftSide = () => {
    return (
        <div>
            <div className="hero min-h-screen bg-orange-200">
                <div className="hero-content flex-col p-[10px]">
                    <img src="https://i.ibb.co/MhWWLhr/World-Books-Day.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Events!!</h1>
                        <p className="py-6 text-xl">Take part in the events.</p>
                        <Link to='/events'>
                            <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Get Started</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeftSide;