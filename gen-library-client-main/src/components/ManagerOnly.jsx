import PropTypes from "prop-types";
import { useAuth } from "../authproviders/AuthContext";
import { Empty } from "./Async";

// Explains the restriction up front. The server enforces it.
const ManagerOnly = ({ children }) => {
    const { access } = useAuth();
    if (access && !access.canManage) {
        return <Empty title="Only library admins can do this">You can still browse and borrow books.</Empty>;
    }
    return children;
};

ManagerOnly.propTypes = {
    children: PropTypes.node,
};

export default ManagerOnly;
