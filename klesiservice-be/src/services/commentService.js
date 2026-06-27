import pool from '../config/db.js';

export const getCommentsByPost = async (postId) => {
  const [rows] = await pool.query(
    `SELECT c.id, c.comment, c.created_at,
            u.id AS user_id, u.name AS author
     FROM comments c
     LEFT JOIN users u ON c.user_id = u.id
     WHERE c.post_id = ?
     ORDER BY c.created_at ASC`,
    [postId]
  );
  return rows;
};

export const createComment = async (postId, userId, comment) => {
  const [result] = await pool.query(
    `INSERT INTO comments (post_id, user_id, comment) VALUES (?, ?, ?)`,
    [postId, userId, comment]
  );
  return { id: result.insertId, post_id: postId, comment };
};

export const findById = async (id) => {
  const [rows] = await pool.query(`SELECT * FROM comments WHERE id = ?`, [id]);
  return rows[0] || null;
};
export const deleteComment = async (id) => {
  await pool.query(`DELETE FROM comments WHERE id = ?`, [id]);
};
