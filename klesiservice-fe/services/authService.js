import api from '@/lib/axios';

const authService = {
  // Login — returns { token, user: { id, name, email, role } }
  login: async ({ email, password }) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  // Register — returns { user }
  register: async ({ name, email, password }) => {
    const res = await api.post('/auth/register', { name, email, password });
    return res.data;
  },

  // Get current user profile
  getMe: async () => {
    const res = await api.get('/auth/me');
    return res.data;
  },

  // Logout — clear local storage
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get stored user from localStorage (no API call)
  getStoredUser: () => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if logged in
  isLoggedIn: () => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('token');
  },

  getToken: () => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  },
};

export default authService;
