import api from '@/lib/axios';

const categoryService = {
  // Public — list all categories
  getAll: async () => {
    const res = await api.get('/categories');
    return res.data;
  },

  // Admin/Super Admin — create category
  create: async (name) => {
    const res = await api.post('/categories', { name });
    return res.data;
  },

  // Admin/Super Admin — delete category
  delete: async (id) => {
    const res = await api.delete(`/categories/${id}`);
    return res.data;
  },
};

export default categoryService;
