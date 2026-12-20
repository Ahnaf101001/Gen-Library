import { useState } from "react";
import PropTypes from "prop-types";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordInput = ({ autoComplete, describedBy }) => {
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <label htmlFor="password" className="mb-1.5 block text-sm">Password</label>
            <div className="relative">
                <input id="password" name="password" type={visible ? "text" : "password"} autoComplete={autoComplete} aria-describedby={describedBy} className="input input-bordered w-full pr-12" required />
                <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-lg text-base-content/70 hover:text-base-content">
                    {visible ? <FaEyeSlash /> : <FaEye />}
                </button>
            </div>
        </div>
    );
};

PasswordInput.propTypes = {
    autoComplete: PropTypes.string.isRequired,
    describedBy: PropTypes.string,
};

export default PasswordInput;
