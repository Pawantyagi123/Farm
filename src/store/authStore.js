import {create} from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  login: async ({email, password}) => {
    try {
      // In a real application, this would be an API call
      const mockUser = {
        id: '1',
        email,
        role: 'admin',
        firstName: 'John',
        lastName: 'Doe',
      };
      set({ user: mockUser, isAuthenticated: true });
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  updateProfile: async (data) => {
    try {
      // In a real application, this would be an API call
      set((state) => ({
        user: state.user ? { ...state.user, ...data } : null
      }));
    } catch (error) {
      console.error('Profile update failed:', error);
      throw error;
    }
  },
  updatePassword: async (currentPassword, newPassword) => {
    try {
      // In a real application, this would be an API call
      console.log('Password updated successfully');
    } catch (error) {
      console.error('Password update failed:', error);
      throw error;
    }
  }
}));
