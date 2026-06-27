import pool from '../config/db.js';

// Ambil semua post yang sudah publik (hanya yang berstatus in_progress)
export const getApprovedPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM react WHERE post_id = p.id) as total_reactions,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.status = 'in_progress'
     ORDER BY p.created_at DESC`
  );
  return rows;
};

export const getInProgressPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.status = 'in_progress'
     ORDER BY p.created_at DESC`
  );
  return rows;
};

export const getResolvedPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.status = 'resolved'
     ORDER BY p.created_at DESC`
  );
  return rows;
};

// kuasa admin & super_admin

export const getRejectedPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.status = 'rejected'
     ORDER BY p.created_at DESC`
  );
  return rows;
};


export const getPendingPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.status = 'pending'
     ORDER BY p.created_at DESC`
  );
  return rows;
}

// Ambil semua post (semua status, untuk super_admin)
export const getAllPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     ORDER BY p.created_at DESC`
  );
  return rows;
};

// Ambil semua post milik user tertentu
export const getPostsByUser = async (userId) => {
  const [rows] = await pool.query(
    `SELECT p.id, p.title, p.content, p.image, p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.user_id = ?
     ORDER BY p.created_at DESC`,
    [userId]
  );
  return rows;
};

// Ambil detail post beserta komentar-komentarnya
export const getPostById = async (id) => {
  const [posts] = await pool.query(
    `SELECT p.id, p.user_id, p.title, p.content, p.image,
            p.location, p.status, p.created_at,
            u.name AS author, c.name AS category,
            (SELECT COUNT(*) FROM react WHERE post_id = p.id) as total_reactions,
            (SELECT COUNT(*) FROM comments WHERE post_id = p.id) as comment_count
     FROM posts p
     LEFT JOIN users      u ON p.user_id     = u.id
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.id = ?`,
    [id]
  );
  if (!posts[0]) return null;

  const [comments] = await pool.query(
    `SELECT cm.id, cm.comment, cm.created_at, u.name AS author
     FROM comments cm
     LEFT JOIN users u ON cm.user_id = u.id
     WHERE cm.post_id = ?
     ORDER BY cm.created_at ASC`,
    [id]
  );

  return { ...posts[0], comments };
};

// Buat post baru
export const createPost = async ({ user_id, category_id, title, content, image, location }) => {
  const [result] = await pool.query(
    `INSERT INTO posts (user_id, category_id, title, content, image, location)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [user_id, category_id || null, title, content, image || null, location || null]
  );
  return { id: result.insertId, title, status: 'pending' };
};

export const updatePost = async (id, { title, content, image, category_id, location }) => {
  const [result] = await pool.query(
    'UPDATE posts SET title = ?, content = ?, image = ?, category_id = ?, location = ? WHERE id = ?',
    [title, content, image, category_id, location || null, id]
  );
  if (result.affectedRows === 0) throw new Error('Post not found.');
  return { id, title, content, image, category_id, location };
};

// Update status post (in_progress / resolved / rejected)
export const updateStatus = async (id, status) => {
  await pool.query('UPDATE posts SET status = ? WHERE id = ?', [status, id]);
  return { id, status };
};

// Hapus post berdasarkan ID
export const deletePost = async (id) => {
  const [result] = await pool.query('DELETE FROM posts WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Cari post berdasarkan ID (untuk cek ownership)
export const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM posts WHERE id = ?', [id]);
  return rows[0] || null;
};
