export interface Account {
    id: string;
    type: string;
    last4: string;
    color: string; // 'blue' | 'black' | 'yellow'
}

import { authApi } from './api/authApi';

export const AuthService = {
    login: async (username: string, password: string) => {
        try {
            const data = await authApi.login(username, password);
            // Transform or store token here if needed
            return data;
        } catch (error) {
            throw error;
        }
    },

    getAccounts: async (): Promise<Account[]> => {
        try {
            const userData = await authApi.fetchAccounts();

            // Transform dummy data into our Account structure
            // In a real app, this mapping depends on the actual API response
            // We'll create some semi-dynamic data based on the user ID to simulate "real" accounts
            const seed = userData.id || 1;

            return [
                { id: `1-${seed}`, type: 'High Yield Savings Acct', last4: '-5922', color: '#006fcf' }, // Blue
                { id: `2-${seed}`, type: 'High Yield Savings Acct', last4: '-1234', color: '#000000' }, // Black
                { id: `3-${seed}`, type: 'High Yield Savings Acct', last4: '-0000', color: '#fdb813' }, // Yellow
            ];
        } catch (error) {
            console.error("Failed to fetch accounts", error);
            throw error;
        }
    },

    verifyOTP: async (email: string, code: string): Promise<boolean> => {
        // Mock verification
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(code === '123456');
            }, 1000);
        });
    }
};
