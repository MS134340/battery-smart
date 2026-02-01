import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
    id: string;
    name: string;
    role: 'DRIVER' | 'AGENT';
    phone: string;
    plan: 'BASIC' | 'PRO';
    planExpiry: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (phone: string, role: 'DRIVER' | 'AGENT') => void;
    logout: () => void;
}

export const useAuth = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            login: (phone: string, role: 'DRIVER' | 'AGENT') => {
                // Mock login
                set({
                    isAuthenticated: true,
                    user: {
                        id: '1',
                        name: role === 'DRIVER' ? 'Vikram Singh' : 'Agent Smith',
                        role,
                        phone,
                        plan: 'PRO',
                        planExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                    },
                });
            },
            logout: () => set({ user: null, isAuthenticated: false }),
        }),
        {
            name: 'driver-auth',
        }
    )
);
