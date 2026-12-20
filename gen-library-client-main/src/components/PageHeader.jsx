import PropTypes from "prop-types";

const PageHeader = ({ title, children }) => (
    <header className="pb-8 pt-12">
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {children && <div className="muted mt-3 max-w-2xl text-lg">{children}</div>}
    </header>
);

PageHeader.propTypes = {
    title: PropTypes.string.isRequired,
    children: PropTypes.node,
};

export default PageHeader;
