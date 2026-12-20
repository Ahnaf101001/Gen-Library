import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../authproviders/AuthContext";
import AuthCard from "../../components/AuthCard";
import PasswordInput from "../../components/PasswordInput";
import { usePageTitle } from "../../lib/usePageTitle";

const isStrong = password => password.length >= 6 && /[A-Z]/.test(password) && /[^A-Za-z0-9\s]/.test(password);

const Register = () => {
    usePageTitle("Create an account");
    const { createUser } = useAuth();
    const [weak, setWeak] = useState(false);

    const handleRegister = ({ name, photoUrl, email, password }) => {
        const strong = isStrong(password);
        setWeak(!strong);
        // The hint under the password field already explains this one.
        if (!strong) return Promise.reject(Object.assign(new Error("Weak password"), { code: "app/weak-password" }));
        return createUser(email, password, name.trim(), photoUrl);
    };

    return (
        <AuthCard
            title="Create an account"
            submitLabel="Create account"
            onSubmit={handleRegister}
            footer={state => <>Already have an account? <Link className="link link-primary" to="/login" state={state}>Log in</Link></>}
        >
            <label className="block">
                <span className="mb-1.5 block text-sm">Name</span>
                <input name="name" type="text" autoComplete="name" className="input input-bordered w-full" required />
            </label>
            <label className="block">
                <span className="mb-1.5 block text-sm">Photo link (optional)</span>
                <input name="photoUrl" type="url" className="input input-bordered w-full" />
            </label>
            <label className="block">
                <span className="mb-1.5 block text-sm">Email</span>
                <input name="email" type="email" autoComplete="email" className="input input-bordered w-full" required />
            </label>
            <div>
                <PasswordInput autoComplete="new-password" describedBy="password-rules" />
                <p id="password-rules" aria-live="polite" className={`mt-1.5 text-sm ${weak ? "text-error" : "text-base-content/70"}`}>
                    Use at least 6 characters, with a capital letter and a symbol.
                </p>
            </div>
        </AuthCard>
    );
};

export default Register;
