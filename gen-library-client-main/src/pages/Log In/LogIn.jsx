import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../authproviders/AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { FaEye, FaEyeSlash, FaGithub, FaGoogle } from "react-icons/fa";

const LogIn = () => {

    useEffect(() => {
        document.title = "GL | Login"
    }, []);

    const { signInUser, signInWithGoogle, signInWithGithub } = useContext(AuthContext);
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const handleLogIn = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        console.log(email, password);

        signInUser(email, password)
            .then(result => {
                console.log(result.user);
                e.target.reset();
                navigate('/')
            })
            .catch(error => {
                console.error(error);
                toast.warning("Invalid email or password");
            })
    }

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(result => {
                console.log(result.user);
                navigate('/')
            })
            .catch(error => {
                console.log(error);
                toast.warning("Failed to sign in with Google");
            })
    }

    const handleGithubSignIn = () => {
        signInWithGithub()
            .then(result => {
                console.log(result.user);
                navigate('/')
            })
            .catch(error => {
                console.log(error);
                toast.warning("Failed to sign in with GitHub");
            })
    }

    return (
        <div>
            <ToastContainer />
            <div className="hero bg-transparent m-auto mb-[100px]">
                <div className="hero-content flex-col lg:flex-col">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold text-white">Login now!</h1>
                    </div>
                    <div className="card shrink-0 w-full lg:w-[500px] max-w-sm shadow-2xl bg-base-100">
                        <form onSubmit={handleLogIn} className="card-body">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input name="email" type="email" placeholder="email" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input
                                    name="password"
                                    type={ showPassword ? "text" : "password"}
                                    placeholder="password"
                                    className="input input-bordered"
                                    required />
                                    <button onClick={ () => setShowPassword(!showPassword)} className="text-2xl absolute top-[175px] lg:left-[320px] left-[280px]">
                                        {
                                            showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
                                        }
                                    </button>
                            </div>
                            <div className="form-control mt-6">
                                <button className="btn text-xl border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Login</button>
                            </div>
                            <p>
                                Not a member? Please <Link className="text-orange-500 font-bold" to='/register'>Register</Link> Now!
                            </p>
                            <div className="flex justify-between mt-4">
                                <button onClick={handleGoogleSignIn} className="btn text-2xl tooltip tooltip-bottom flex items-center" data-tip={'Google'}><FaGoogle></FaGoogle> Google</button>
                                <button onClick={handleGithubSignIn} className="btn text-2xl tooltip tooltip-bottom flex items-center" data-tip={'GitHub'}><FaGithub></FaGithub> Github</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogIn;