import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios'; // Make sure this path is correct

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    // Check for logged-in user on startup
    useEffect(() => {
    const storedUser = localStorage.getItem('userInfo');
    const token = localStorage.getItem('token');

    // ONLY try to parse if storedUser exists AND isn't the string "undefined"
    if (storedUser && storedUser !== "undefined" && token) {
        try {
            setUser(JSON.parse(storedUser));
        } catch (error) {
            console.error("Failed to parse user data:", error);
            localStorage.removeItem('userInfo'); // Clean up bad data
        }
    }
}, []);

    // 1. ADDED LOGIN FUNCTION
    const login = async (email, password) => {
        const { data } = await API.post('/auth/login', { email, password });
        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data.user));
        setUser(data.user);
        navigate('/'); // Redirect to Dashboard
    };

    // 2. ADDED REGISTER FUNCTION
    const register = async (name, email, password) => {
        const { data } = await API.post('/auth/register', { name, email, password });
        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data.user));
        setUser(data.user);
        navigate('/'); // Redirect to Dashboard
    };

    const logout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, setUser, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};