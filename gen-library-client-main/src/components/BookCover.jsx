import { useState } from "react";
import PropTypes from "prop-types";

// Shows the cover image, or a typeset cover when the image is missing or broken.
const BookCover = ({ src, name, author, className = "" }) => {
    const [failedSrc, setFailedSrc] = useState(null);
    const usable = /^https?:\/\//i.test(src || "") && src !== failedSrc;

    return (
        <div className={`relative aspect-[2/3] overflow-hidden rounded-md bg-base-300 ${className}`}>
            {usable ? (
                <img
                    src={src}
                    alt={`Cover of ${name}`}
                    loading="lazy"
                    onError={() => setFailedSrc(src)}
                    className="h-full w-full object-cover"
                />
            ) : (
                <div
                    role="img"
                    aria-label={`Cover of ${name || "book"}`}
                    className="flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1d4a58] to-[#12263c] p-[10%]"
                >
                    <span className="line-clamp-5 break-words font-serif text-lg leading-tight">{name || "Untitled"}</span>
                    <span className="muted line-clamp-2 break-words text-xs">{author}</span>
                </div>
            )}
        </div>
    );
};

BookCover.propTypes = {
    src: PropTypes.string,
    name: PropTypes.string,
    author: PropTypes.string,
    className: PropTypes.string,
};

export default BookCover;
