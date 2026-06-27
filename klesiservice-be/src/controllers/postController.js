import * as postService from '../services/postService.js';
import jwt from 'jsonwebtoken';

export const listPosts = async (req, res) => {
  try {
    const data = await postService.getApprovedPosts();
    return res.json({ success: true, message: 'Posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// GET /api/posts/me — semua post milik user yang login
export const listMyPosts = async (req, res) => {
  try {
    const data = await postService.getPostsByUser(req.user.id);
    return res.json({ success: true, message: 'Your posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// GET /api/posts/:id — detail post + komentar (publik dengan pembatasan untuk status privat)
export const getPost = async (req, res) => {
  try {
    const data = await postService.getPostById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: 'Post not found.', data: null });
    }

    // Laporan dengan status 'resolved', 'pending', atau 'rejected' tidak boleh diakses oleh publik.
    // Hanya pemilik laporan (owner) atau admin/super_admin yang boleh melihatnya.
    if (['resolved', 'pending', 'rejected'].includes(data.status)) {
      const authHeader = req.headers['authorization'];
      if (!authHeader) {
        return res.status(403).json({ success: false, message: 'Access denied. This post is private.', data: null });
      }
      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(403).json({ success: false, message: 'Access denied. This post is private.', data: null });
      }

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const isOwner = data.user_id === decoded.id;
        const isAdmin = ['admin', 'super_admin'].includes(decoded.role);
        if (!isOwner && !isAdmin) {
          return res.status(403).json({ success: false, message: 'Access denied. This post is private.', data: null });
        }
      } catch (err) {
        return res.status(403).json({ success: false, message: 'Access denied. This post is private.', data: null });
      }
    }

    return res.json({ success: true, message: 'Post retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// PUT /api/posts/:id — edit post sendiri (owner only)
export const updatePost = async (req, res) => {
  try {
    const post = await postService.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.', data: null });
    }

    if (post.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You can edit your own post only.', data: null });
    }

    const { category_id, title, content, location } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;
    const data = await postService.updatePost(req.params.id, { category_id, title, content, image, location });
    return res.json({ success: true, message: 'Post updated.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// POST /api/posts — buat post baru (auth required)
export const createPost = async (req, res) => {
  try {
    const { category_id, title, content, location } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required.', data: null });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const data = await postService.createPost({
      user_id: req.user.id, category_id, title, content, image, location,
    });

    return res.status(201).json({ success: true, message: 'Post created.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

export const getRejectedPosts = async (req, res) => {
  try {
    const data = await postService.getRejectedPosts();
    return res.json({ success: true, message: 'Posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

export const getInProgressPosts = async (req, res) => {
  try {
    const data = await postService.getInProgressPosts();
    return res.json({ success: true, message: 'Posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

export const getResolvedPosts = async (req, res) => {
  try {
    const data = await postService.getResolvedPosts();
    return res.json({ success: true, message: 'Posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// buat liat post yg pending, admin dan super_admin
export const getPendingPosts = async (req, res) => {
  try {
    const data = await postService.getPendingPosts();
    return res.json({ success: true, message: 'Posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// buat liat semua postas 
export const getAllPosts = async (req, res) => {
  try {
    const data = await postService.getAllPosts();
    return res.json({ success: true, message: 'Posts retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// PATCH /api/posts/:id/status — approve/reject (admin only)
export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['in_progress', 'resolved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be in_progress, resolved, or rejected.', data: null });
    }

    const data = await postService.updateStatus(req.params.id, status);
    return res.json({ success: true, message: `Post ${status}.`, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// DELETE /api/posts/:id — hapus post (owner atau admin)
export const deletePost = async (req, res) => {
  try {
    const post = await postService.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.', data: null });
    }

    const isOwner = post.user_id === req.user.id;
    const isAdmin = ['admin', 'super_admin'].includes(req.user.role);
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Access denied.', data: null });
    }

    await postService.deletePost(req.params.id);
    return res.json({ success: true, message: 'Post deleted.', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};
