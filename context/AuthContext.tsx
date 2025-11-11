

import React, { createContext, useState, useContext, ReactNode, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UserRole, AdminUser } from '../types';
import { useData } from './DataContext';

interface AuthContextType {
  isAuthenticated: boolean;
  user: AdminUser | null;
  role: UserRole | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CREDENTIALS_STORAGE_KEY = 'rocketshop_admin_credentials';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { users, addUser } = useData();
    const navigate = useNavigate();
    const [user, setUser] = useState<AdminUser | null>(null);

    // On initial load, check localStorage for a saved session
    useEffect(() => {
        try {
            const savedUserJson = localStorage.getItem('rocketshop_auth_user');
            if (savedUserJson) {
                const savedUser = JSON.parse(savedUserJson);
                // Check if user still exists in our 'DB'
                const userExists = users.find(u => u.id === savedUser.id);
                if (userExists) {
                    setUser(userExists);
                } else {
                    localStorage.removeItem('rocketshop_auth_user');
                }
            }
        } catch (error) {
            console.error("Failed to load user from session:", error);
            localStorage.removeItem('rocketshop_auth_user');
        }
    }, [users]); // Re-check if the main user list changes

    const login = useCallback(async (email: string, password: string): Promise<void> => {
        const savedCredsJson = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
        const savedCreds = savedCredsJson ? JSON.parse(savedCredsJson) : null;

        // Determine which credentials to use for authentication: saved or default
        const authEmail = savedCreds ? savedCreds.email : 'admin@rocketshop.com';
        const authPassword = savedCreds ? savedCreds.password : 'admin123';

        // Validate against the source of truth
        if (email.toLowerCase() !== authEmail.toLowerCase() || password !== authPassword) {
            throw new Error("Invalid email or password.");
        }

        let foundUser = users.find(u => u.email.toLowerCase() === authEmail.toLowerCase());

        // Handle first-time ever login
        if (!foundUser) {
             // This condition is met only on the very first login with default credentials
            if (authEmail === 'admin@rocketshop.com' && !savedCreds) {
                const newAdmin: Omit<AdminUser, 'id'> = {
                    name: 'Admin User',
                    email: 'admin@rocketshop.com',
                    role: 'Admin',
                    avatarUrl: 'https://picsum.photos/seed/avatar/100/100',
                    phoneNumber: '213668123456',
                };
                addUser(newAdmin);
                // Instruct user to log in again. This avoids stale state issues on initial creation.
                throw new Error("Admin account created. Please log in again to continue.");
            } else {
                // This could happen if credentials exist but the user profile was somehow deleted.
                throw new Error("Authenticated user profile not found.");
            }
        }

        // If user is found, proceed with login
        setUser(foundUser);
        localStorage.setItem('rocketshop_auth_user', JSON.stringify(foundUser));
        navigate('/admin');

    }, [users, navigate, addUser]);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('rocketshop_auth_user');
        navigate('/');
    }, [navigate]);

    const isAuthenticated = !!user;
    const role = user?.role || null;

    const value = useMemo(() => ({ isAuthenticated, user, role, login, logout }), [isAuthenticated, user, role, login, logout]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
