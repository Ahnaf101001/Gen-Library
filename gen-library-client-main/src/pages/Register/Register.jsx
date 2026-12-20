import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../authproviders/AuthProvider";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { updateProfile } from "firebase/auth";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {

    useEffect(() => {
        document.title = "GL | Register"
    }, []);

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const { createUser } = useContext(AuthContext);

    const handleRegister = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const photoUrl = e.target.photoUrl.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        // Check if password meets all conditions
        if (password.length < 6 || !/(?=.*[A-Z])/.test(password) || !/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
            let errorMessage = "Password must ";
            if (password.length < 6) {
                errorMessage += "be at least 6 characters long";
            }
            if (!/(?=.*[A-Z])/.test(password)) {
                errorMessage += (errorMessage.length > 15 ? ", " : "") + "contain at least one uppercase letter";
            }
            if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
                errorMessage += (errorMessage.length > 15 ? ", " : "") + "contain at least one special character";
            }
            toast.error(errorMessage);
            return;
        }

        console.log(name, email, password, photoUrl);

        createUser(email, password)
            .then(result => {
                console.log(result.user);

                updateProfile(result.user, {
                    displayName: name,
                    photoURL: photoUrl
                })
                    .then(() => { "Profile registered" })
                    .catch()

                e.target.reset();
                navigate('/');
            })
            .catch(error => {
                console.error(error);
                toast.warning("Invalid password");
            })
    }

    return (
        <div>
            <ToastContainer />
            <div className="hero bg-transparent m-auto mt-[100px]">
                <div className="hero-content flex-col lg:flex-col">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold text-white">Register now!</h1>
                    </div>
                    <div className="card shrink-0 w-full lg:w-[500px] max-w-sm shadow-2xl bg-base-100">
                        <form onSubmit={handleRegister} className="card-body">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Name</span>
                                </label>
                                <input name="name" type="text" placeholder="Name" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Photo Url</span>
                                </label>
                                <input name="photoUrl" type="url" placeholder="Photo Url" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input name="email" type="email" placeholder="Email" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="password"
                                    className="input input-bordered"
                                    required />
                                <button onClick={() => setShowPassword(!showPassword)} className="text-2xl absolute top-[355px] left-[270px] lg:left-[320px]">
                                    {
                                        showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
                                    }
                                </button>
                            </div>
                            <div className="form-control mt-6">
                                <button className="btn text-xl w-full border-orange-500 hover:border-orange-500 bg-orange-500 hover:bg-white hover:text-orange-500 text-white">Register</button>
                            </div>
                            <p>
                                Already registered? Please <Link className="text-orange-500 font-bold" to='/login'>Login</Link> Now!
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
