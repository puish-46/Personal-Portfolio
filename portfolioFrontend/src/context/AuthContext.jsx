import { createContext, useContext, useState, useEffect } from 'react';
import { verifyAdmin } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const res = await verifyAdmin();
            setAdmin(res.data.admin);
        } catch {
            localStorage.removeItem('adminToken');
            setAdmin(null);
        }
        setLoading(false);
    };

    const login = (token, adminData) => {
        localStorage.setItem('adminToken', token);
        setAdmin(adminData);
    };

    const logout = () => {
        localStorage.removeItem('adminToken');
        setAdmin(null);
    };

    return (
        <AuthContext.Provider value={{ admin, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
