import api from '@/lib/axios';

const postService = {
  // Public — approved posts
  getApproved: async () => {
    const res = await api.get('/posts');
    return res.data;
  },
  
  // Auth — user's own posts
  getMyPosts: async () => {
    const res = await api.get('/posts/me');
    return res.data;
  },

  // Public — post detail + comments
  getById: async (id) => {
    const res = await api.get(`/posts/${id}`);
    return res.data;
  },

  // Auth — create post
  create: async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });
    const res = await api.post('/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  // Auth (owner) — update own post
  update: async (id, data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });
    const res = await api.put(`/posts/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  // Auth (owner or admin) — delete post
  delete: async (id) => {
    const res = await api.delete(`/posts/${id}`);
    return res.data;
  },

  // Admin/Super Admin — pending posts
  getPending: async () => {
    const res = await api.get('/posts/pending');
    return res.data;
  },

  // Admin/Super Admin — rejected posts
  getRejected: async () => {
    const res = await api.get('/posts/rejected');
    return res.data;
  },

  getInProgress: async () => {
    const res = await api.get('/posts/in-progress');
    return res.data;
  },

  getResolved: async () => {
    const res = await api.get('/posts/resolved');
    return res.data;
  },

  // Admin/Super Admin — all posts
  getAll: async () => {
    const res = await api.get('/posts/all');
    return res.data;
  },

  // Admin/Super Admin — approve or reject
  updateStatus: async (id, status) => {
    const res = await api.patch(`/posts/${id}/status`, { status });
    return res.data;
  },
};

export default postService;
