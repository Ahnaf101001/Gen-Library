import { useState } from "react";
import PropTypes from "prop-types";
import BookCover from "./BookCover";
import { Rating, Stock } from "./BookMeta";

const EMPTY = { name: "", author: "", category: "", quantity: "", rating: "", image: "", description: "", text: "" };

const isWebUrl = value => {
    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
};

// These match the checks on the server.
function validate(values) {
    const errors = {};
    for (const field of Object.keys(EMPTY)) {
        if (!String(values[field]).trim()) errors[field] = "Fill in this field.";
    }
    const quantity = Number(values.quantity);
    if (!errors.quantity && !(Number.isInteger(quantity) && quantity >= 0 && quantity <= 100000)) {
        errors.quantity = "Enter a whole number, 0 or more.";
    }
    const rating = Number(values.rating);
    if (!errors.rating && !(rating >= 0 && rating <= 5)) errors.rating = "Enter a number from 0 to 5.";
    if (!errors.image && !isWebUrl(values.image)) errors.image = "Enter a full image link that starts with https://.";
    return errors;
}

const FIELDS = [
    { name: "name", label: "Title", maxLength: 200 },
    { name: "author", label: "Author", maxLength: 200 },
    { name: "category", label: "Category", maxLength: 100 },
    { name: "quantity", label: "Copies", type: "number", min: 0, step: 1, inputMode: "numeric" },
    { name: "rating", label: "Rating out of 5", type: "number", min: 0, max: 5, step: 0.1, inputMode: "decimal" },
    { name: "image", label: "Cover image link", type: "url" },
    { name: "description", label: "Short description", maxLength: 1000, wide: true },
    { name: "text", label: "About the book", maxLength: 5000, wide: true, multiline: true },
];

// onSubmit returns true when the form should be cleared.
const BookForm = ({ book, submitLabel, onSubmit, children }) => {
    const [values, setValues] = useState(() => Object.fromEntries(
        Object.keys(EMPTY).map(field => [field, String(book?.[field] ?? "")]),
    ));
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const change = ({ target }) => {
        setValues(current => ({ ...current, [target.name]: target.value }));
        setErrors(current => ({ ...current, [target.name]: undefined }));
    };

    const submit = async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const found = validate(values);
        setErrors(found);
        const firstInvalid = FIELDS.find(field => found[field.name]);
        if (firstInvalid) {
            form.elements[firstInvalid.name].focus();
            return;
        }
        setSaving(true);
        const clear = await onSubmit({ ...values, quantity: Number(values.quantity), rating: Number(values.rating) });
        setSaving(false);
        if (clear) setValues(EMPTY);
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_16rem]">
            <form onSubmit={submit} noValidate className="glass-card order-2 grid content-start gap-5 p-5 sm:grid-cols-2 sm:p-8 lg:order-1">
                {FIELDS.map(({ name, label, wide, multiline, ...input }) => {
                    const Field = multiline ? "textarea" : "input";
                    return (
                        <div key={name} className={wide ? "sm:col-span-2" : ""}>
                            <label htmlFor={`book-${name}`} className="mb-1.5 block text-sm">{label}</label>
                            <Field
                                id={`book-${name}`}
                                name={name}
                                value={values[name]}
                                onChange={change}
                                aria-invalid={Boolean(errors[name])}
                                aria-describedby={`book-${name}-error`}
                                className={`w-full ${multiline ? "textarea textarea-bordered min-h-[8rem] text-base" : "input input-bordered"} ${errors[name] ? "border-error" : ""}`}
                                {...input}
                            />
                            <p id={`book-${name}-error`} className="mt-1 text-sm text-error">{errors[name]}</p>
                        </div>
                    );
                })}
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                    <button type="submit" disabled={saving} className="btn btn-primary">
                        {saving && <span className="loading loading-spinner loading-sm" />}
                        {submitLabel}
                    </button>
                    {children}
                </div>
            </form>
            <aside aria-label="Preview" className="order-1 mx-auto w-40 lg:order-2 lg:w-full">
                <div className="lg:sticky lg:top-24">
                    <BookCover src={values.image.trim()} name={values.name || "Title"} author={values.author || "Author"} />
                    <div className="mt-3 flex flex-wrap justify-between gap-2">
                        <Rating value={Number(values.rating)} />
                        <Stock quantity={Number(values.quantity)} />
                    </div>
                </div>
            </aside>
        </div>
    );
};

BookForm.propTypes = {
    book: PropTypes.object,
    submitLabel: PropTypes.string.isRequired,
    onSubmit: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default BookForm;
