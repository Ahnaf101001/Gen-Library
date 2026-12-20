import { useState } from "react";
import PropTypes from "prop-types";
import { Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { useAuth } from "../authproviders/AuthContext";
import { authErrorMessage } from "../lib/authErrors";

// Shared by login and register. Once there is a user, it returns them to the
// page they first asked for.
const AuthCard = ({ title, submitLabel, onSubmit, footer, children }) => {
    const { user, signInWithGoogle, signInWithGithub } = useAuth();
    const { state } = useLocation();
    const [busy, setBusy] = useState(false);

    if (user) return <Navigate to={state?.from || "/"} replace />;

    const run = async action => {
        setBusy(true);
        try {
            await action();
            toast.success("You're logged in.");
        } catch (error) {
            const message = authErrorMessage(error);
            if (message) toast.error(message);
        } finally {
            setBusy(false);
        }
    };

    const submit = event => {
        event.preventDefault();
        const values = Object.fromEntries(new FormData(event.currentTarget));
        run(() => onSubmit(values));
    };

    return (
        <div className="page flex justify-center pt-12 sm:pt-16">
            <div className="glass-card w-full max-w-md p-6 sm:p-8">
                <h1 className="text-4xl">{title}</h1>
                <form onSubmit={submit} className="mt-7 space-y-5">
                    {children}
                    <button type="submit" disabled={busy} className="btn btn-primary w-full">
                        {busy && <span className="loading loading-spinner loading-sm" />}
                        {submitLabel}
                    </button>
                </form>
                <div className="divider my-6 text-sm text-base-content/70">or</div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <button type="button" disabled={busy} onClick={() => run(signInWithGoogle)} className="btn"><FaGoogle aria-hidden="true" /> Google</button>
                    <button type="button" disabled={busy} onClick={() => run(signInWithGithub)} className="btn"><FaGithub aria-hidden="true" /> GitHub</button>
                </div>
                <p className="mt-7 text-sm">{footer(state)}</p>
            </div>
        </div>
    );
};

AuthCard.propTypes = {
    title: PropTypes.string.isRequired,
    submitLabel: PropTypes.string.isRequired,
    onSubmit: PropTypes.func.isRequired,
    footer: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default AuthCard;
