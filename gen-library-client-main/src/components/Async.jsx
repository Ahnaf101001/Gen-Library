import PropTypes from "prop-types";

export const BookGrid = ({ children }) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">{children}</div>
);

export const WakingNotice = ({ show }) => (
    <div role="status">
        {show && (
            <p className="mb-6 flex items-center gap-3 rounded-box bg-base-200 px-4 py-3 text-sm">
                <span className="loading loading-spinner loading-sm shrink-0 text-primary" />
                The library server is waking up after a quiet spell. This can take up to a minute.
            </p>
        )}
    </div>
);

export const BookGridSkeleton = ({ count = 10 }) => (
    <BookGrid>
        {Array.from({ length: count }, (_, index) => (
            <div key={index} className="glass-card p-3" aria-hidden="true">
                <div className="skeleton aspect-[2/3] w-full rounded-md bg-base-300" />
                <div className="skeleton mt-4 h-4 w-4/5 bg-base-300" />
                <div className="skeleton mt-2 h-3 w-1/2 bg-base-300" />
            </div>
        ))}
    </BookGrid>
);

export const LoadError = ({ error, onRetry }) => (
    <div role="alert" className="glass-card mx-auto max-w-lg p-8 text-center">
        <p className="font-serif text-2xl">This didn&apos;t load</p>
        <p className="muted mt-2">{error.message}</p>
        <button type="button" className="btn btn-primary mt-6" onClick={onRetry}>Try again</button>
    </div>
);

export const Empty = ({ title, children }) => (
    <div className="glass-card mx-auto max-w-lg p-8 text-center">
        <p className="font-serif text-2xl">{title}</p>
        <div className="muted mt-2">{children}</div>
    </div>
);

BookGrid.propTypes = { children: PropTypes.node };
WakingNotice.propTypes = { show: PropTypes.bool };
BookGridSkeleton.propTypes = { count: PropTypes.number };
LoadError.propTypes = { error: PropTypes.object.isRequired, onRetry: PropTypes.func.isRequired };
Empty.propTypes = { title: PropTypes.string.isRequired, children: PropTypes.node };
