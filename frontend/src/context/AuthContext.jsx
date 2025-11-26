import React, { createContext, useState, useEffect, useContext } from 'react';
import apiClient from '../api/apiClient';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('jwtToken');
        if (token) {
            fetchUser();
        } else {
            setIsLoading(false);
        }
    }, []);

    const fetchUser = async () => {
        try {
            
            const res = await apiClient.get('/auth/me'); 
            setUser(res.data);
        } catch (error) {
            localStorage.removeItem('jwtToken');
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email, password) => {
        const res = await apiClient.post('/auth/login', { email, password });
        
        localStorage.setItem('jwtToken', res.data.token);
        setUser(res.data.user);
        return res.data.user;
    };
    
    const register = async (username, email, password) => {
        const res = await apiClient.post('/auth/register', { username, email, password });
        
        localStorage.setItem('jwtToken', res.data.token);
        setUser(res.data.user);
        return res.data.user;
    };

    const logout = () => {
        localStorage.removeItem('jwtToken');
        setUser(null);
       
    };
    
    const contextValue = { 
        user, 
        isLoading, 
        login, 
        register,
        logout, 
        isAuthenticated: !!user 
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};