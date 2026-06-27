import api from '@/lib/axios';

const userService = {
  // Super Admin — list all users
  getAll: async () => {
    const res = await api.get('/users');
    return res.data;
  },

  // Super Admin — create user
  create: async ({ name, email, password, role }) => {
    const res = await api.post('/users', { name, email, password, role });
    return res.data;
  },

  // Super Admin — update user
  update: async (id, data) => {
    const res = await api.put(`/users/${id}`, data);
    return res.data;
  },

  // Super Admin — delete user
  delete: async (id) => {
    const res = await api.delete(`/users/${id}`);
    return res.data;
  },
};

export default userService;
