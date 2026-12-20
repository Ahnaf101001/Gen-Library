import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
    GithubAuthProvider, GoogleAuthProvider, createUserWithEmailAndPassword, onAuthStateChanged,
    signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile,
} from "firebase/auth";
import auth from "../firebase/firebase.config";
import { api } from "../lib/api";
import { AuthContext } from "./AuthContext";

const toUser = ({ uid, email, displayName, photoURL }) => ({ uid, email, displayName, photoURL });

const withAuth = action => (auth
    ? action()
    : Promise.reject(Object.assign(new Error("Firebase is not configured"), { code: "auth/not-configured" })));

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(auth));
    const [access, setAccess] = useState(null);

    useEffect(() => {
        if (!auth) return undefined;
        return onAuthStateChanged(auth, current => {
            setUser(current ? toUser(current) : null);
            setLoading(false);
        });
    }, []);

    // The server decides who is an admin, so the role always comes from there.
    // If it can't be reached, forms stay usable and the server still checks them.
    const uid = user?.uid;
    useEffect(() => {
        setAccess(null);
        if (!uid) return undefined;
        let active = true;
        api("/me").then(
            data => active && setAccess(data),
            () => active && setAccess({ role: null, canManage: true, canDelete: false }),
        );
        return () => { active = false; };
    }, [uid]);

    const createUser = useCallback((email, password, displayName, photoURL) => withAuth(async () => {
        const { user: created } = await createUserWithEmailAndPassword(auth, email, password);
        // The account exists at this point, so a failed profile update is not fatal.
        await updateProfile(created, { displayName, photoURL: photoURL || null }).catch(console.error);
        setUser(toUser(created));
    }), []);

    const value = useMemo(() => ({
        user,
        loading,
        access,
        createUser,
        signInUser: (email, password) => withAuth(() => signInWithEmailAndPassword(auth, email, password)),
        signInWithGoogle: () => withAuth(() => signInWithPopup(auth, new GoogleAuthProvider())),
        signInWithGithub: () => withAuth(() => signInWithPopup(auth, new GithubAuthProvider())),
        logOut: () => withAuth(() => signOut(auth)),
    }), [user, loading, access, createUser]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
    children: PropTypes.node,
};

export default AuthProvider;
