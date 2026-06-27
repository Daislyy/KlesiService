import api from '@/lib/axios';

const commentService = {
  // Public — get comments for a post
  getByPostId: async (postId) => {
    const res = await api.get(`/posts/${postId}/comments`);
    return res.data;
  },

  // Auth — add comment to a post
  create: async (postId, comment) => {
    const res = await api.post(`/posts/${postId}/comments`, { comment });
    return res.data;
  },

  // Auth (owner or admin) — delete comment
  delete: async (commentId) => {
    const res = await api.delete(`/comments/${commentId}`);
    return res.data;
  },
};

export default commentService;
