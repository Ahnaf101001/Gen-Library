import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

// A native dialog, which provides focus trapping and Escape to close.
// Render it only while it should be open.
const Modal = ({ title, onClose, children }) => {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={ref}
            className="modal modal-bottom sm:modal-middle"
            aria-labelledby="modal-title"
            onCancel={event => { event.preventDefault(); onClose(); }}
            onMouseDown={event => event.target === ref.current && onClose()}
        >
            <div className="modal-box border border-white/10 bg-base-200">
                <div className="flex items-start justify-between gap-4">
                    <h2 id="modal-title" className="text-2xl">{title}</h2>
                    <button type="button" className="btn btn-circle btn-ghost btn-sm" aria-label="Close" onClick={onClose}>✕</button>
                </div>
                {children}
            </div>
        </dialog>
    );
};

Modal.propTypes = {
    title: PropTypes.string.isRequired,
    onClose: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default Modal;
