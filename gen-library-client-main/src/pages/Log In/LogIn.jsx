import { Link } from "react-router-dom";
import { useAuth } from "../../authproviders/AuthContext";
import AuthCard from "../../components/AuthCard";
import PasswordInput from "../../components/PasswordInput";
import { usePageTitle } from "../../lib/usePageTitle";

const LogIn = () => {
    usePageTitle("Log in");
    const { signInUser } = useAuth();

    return (
        <AuthCard
            title="Log in"
            submitLabel="Log in"
            onSubmit={({ email, password }) => signInUser(email, password)}
            footer={state => <>New here? <Link className="link link-primary" to="/register" state={state}>Create an account</Link></>}
        >
            <label className="block">
                <span className="mb-1.5 block text-sm">Email</span>
                <input name="email" type="email" autoComplete="email" className="input input-bordered w-full" required />
            </label>
            <PasswordInput autoComplete="current-password" />
        </AuthCard>
    );
};

export default LogIn;
