
import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userInfo = localStorage.getItem('userInfo');

        if (userInfo) {
            setUser(JSON.parse(userInfo));
        }

        setLoading(false);
    }, []);

    const saveUser = (userData) => {
        setUser(userData);
        localStorage.setItem('userInfo', JSON.stringify(userData));
        localStorage.setItem('token', 'demo-token');
        return userData;
    };

    const login = async (email, password) => {
        if (!email || !password) {
            throw 'Please enter email and password';
        }

        const savedUser = JSON.parse(
            localStorage.getItem('demoUser') || 'null'
        );

        const userData = {
            name: savedUser?.email === email
                ? savedUser.name
                : email.split('@')[0],
            email,
            role: 'admin'
        };

        return saveUser(userData);
    };

    const register = async (name, email, password) => {
        if (!name || !email || !password) {
            throw 'Please fill all fields';
        }

        localStorage.setItem(
            'pendingUser',
            JSON.stringify({ name, email })
        );

        return {
            message: 'Demo registration successful. Continue to verification.',
            email
        };
    };

    const verifyOTP = async (email, otp) => {
        if (!otp || otp.length !== 6) {
            throw 'Please enter a valid 6-digit OTP';
        }

        const pendingUser = JSON.parse(
            localStorage.getItem('pendingUser') || 'null'
        );

        if (!pendingUser || pendingUser.email !== email) {
            throw 'Please register again';
        }

        const userData = {
            name: pendingUser.name,
            email: pendingUser.email,
            role: 'admin'
        };

        localStorage.setItem('demoUser', JSON.stringify(userData));
        localStorage.removeItem('pendingUser');

        return saveUser(userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider
            value={{ user, login, register, verifyOTP, logout, loading }}
        >
            {!loading && children}
        </AuthContext.Provider>
    );
};

