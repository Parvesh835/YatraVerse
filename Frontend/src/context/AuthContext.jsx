import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8888';
axios.defaults.withCredentials = true;

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`${API}/auth/me`)
            .then((res) => setUser(res.data.user))
            .catch(() => setUser(null))
            .finally(() => setLoading(false))
        
    }, []);

    const login = async (email, password) => {
        const res = await axios.post(`${API}/auth/login`, { email, password });
        setUser(res.data.user);
        return res.data.user;
    };

    const logout = async () => {
        await axios.post(`${API}/auth/logout`);
        setUser(null);
    }
    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);