import * as commentService from '../services/commentService.js';


export const getComments = async (req, res) => {
  try {
    const data = await commentService.getCommentsByPost(req.params.id);
    return res.json({ success: true, message: 'Comments retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};


export const addComment = async (req, res) => {
  try {
    const { comment } = req.body;
    if (!comment) {
      return res.status(400).json({ success: false, message: 'Comment text is required.', data: null });
    }

    const data = await commentService.createComment(req.params.id, req.user.id, comment);

    return res.status(201).json({ success: true, message: 'Comment added.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};


export const removeComment = async (req, res) => {
  try {
    const existing = await commentService.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Comment not found.', data: null });
    }

    const isOwner = existing.user_id === req.user.id;
    const isAdmin = ['admin', 'super_admin'].includes(req.user.role);
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Access denied.', data: null });
    }

    await commentService.deleteComment(req.params.id);

    return res.json({ success: true, message: 'Comment deleted.', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};
