const PageSpinner = () => (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <span className="loading loading-spinner loading-lg text-primary" />
        <span className="sr-only">Loading</span>
    </div>
);

export default PageSpinner;
