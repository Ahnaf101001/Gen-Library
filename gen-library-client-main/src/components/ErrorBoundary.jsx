import { Component } from "react";
import PropTypes from "prop-types";

class ErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error, info) {
        console.error(error, info.componentStack);
    }

    render() {
        if (!this.state.failed) return this.props.children;
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
                <h1 className="text-4xl">Gen Library couldn&apos;t load</h1>
                <p className="muted">Reload the page to try again.</p>
                <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
            </div>
        );
    }
}

ErrorBoundary.propTypes = {
    children: PropTypes.node,
};

export default ErrorBoundary;
