import { useContext } from 'react';
import { AuthContext } from '../authproviders/AuthProvider';
import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const PrivateRoute = ({ children }) => {

    const { user, loading } = useContext(AuthContext);

    if(loading){
        return <span className="loading loading-bars loading-lg text-orange-500"></span>
    }

    if (user) {
        return children;
    }


    return <Navigate to='/login'></Navigate>;
};

export default PrivateRoute;

PrivateRoute.propTypes = {
    children: PropTypes.node,
}