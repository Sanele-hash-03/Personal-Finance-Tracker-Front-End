import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
    const { user } = useContext(AuthContext);
    const userInfo = localStorage.getItem('userInfo');
    
    // We check both state and localStorage for persistence
    return (user || userInfo) ? children : <Navigate to="/login" />;
};

export default PrivateRoute;