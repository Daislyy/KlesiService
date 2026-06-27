import api from '@/lib/axios';

const reactService = {
  reactToPost: async (postId, reaction) => {
    const response = await api.post(`/posts/${postId}/react`, { reaction });
    return response.data;
  },

  getReactions: async (postId) => {
    const response = await api.get(`/posts/${postId}/reactions`);
    return response.data;
  }
};

export default reactService;
