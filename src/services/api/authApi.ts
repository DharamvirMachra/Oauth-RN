import apiClient from './apiClient';

export const authApi = {
    login: async (username: string, password: string) => {
        const response = await apiClient.post('/auth/login', {
            username,
            password,
        });
        return response.data;
    },

    // Mocking an account fetch using a user details endpoint
    fetchAccounts: async () => {
        // In a real app, this might be /accounts
        // For DummyJSON, we'll fetch the current user's data which is authenticated context
        // But since we are stateless in this dummy setup, let's just fetch 'users/1' or similar mock 
        // to verify network connectivity.
        // Actually, dummyjson /auth/login returns the user data including ID. 
        // Let's use /users/1 as a "Get Account Details" mock.
        const response = await apiClient.get('/users/1');
        return response.data;
    }
};
