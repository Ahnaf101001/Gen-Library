import 'boxicons'
import { Link } from 'react-router-dom';

const Error = () => {
    return (
        <div>
            <div>
                <div>
                    <h1 className="text-5xl font-black text-center mt-[250px]"><span className="text-red-500">404 Alert!!</span></h1>
                    <h1 className="text-5xl font-black text-center mt-[40px]">Page Not Found</h1>
                    <h1 className="text-5xl font-black text-center mt-[40px]">Oops Looks Like You Ran Into A Problem <span className="text-red-500">!!</span></h1>
                    <div className='text-center mt-10'><Link to='/'>Go Bact To Home</Link></div>
                </div>
            </div>
        </div>
    );
};

export default Error;