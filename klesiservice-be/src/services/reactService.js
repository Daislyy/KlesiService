import pool from '../config/db.js';

export const toggleReaction = async (postId, userId, reaction) => {
  // Check if reaction already exists
  const [existing] = await pool.query(
    'SELECT * FROM react WHERE post_id = ? AND user_id = ?',
    [postId, userId]
  );

  if (existing.length > 0) {
    if (existing[0].reaction === reaction) {
      await pool.query(
        'DELETE FROM react WHERE post_id = ? AND user_id = ?',
        [postId, userId]
      );
      return { action: 'removed' };
    } else {
      // Different reaction, update it
      await pool.query(
        'UPDATE react SET reaction = ? WHERE post_id = ? AND user_id = ?',
        [reaction, postId, userId]
      );
      return { action: 'updated', reaction };
    }
  } else {
    // New reaction
    await pool.query(
      'INSERT INTO react (post_id, user_id, reaction) VALUES (?, ?, ?)',
      [postId, userId, reaction]
    );
    return { action: 'added', reaction };
  }
};

export const getReactionCounts = async (postId) => {
  const [rows] = await pool.query(
    `SELECT reaction, COUNT(*) as count 
     FROM react 
     WHERE post_id = ? 
     GROUP BY reaction`,
    [postId]
  );
  
  const counts = {
    like: 0,
    love: 0,
    haha: 0,
    wow: 0,
    sad: 0,
    angry: 0
  };
  
  rows.forEach(row => {
    counts[row.reaction] = row.count;
  });
  
  return counts;
};

export const getUserReaction = async (postId, userId) => {
  const [rows] = await pool.query(
    'SELECT reaction FROM react WHERE post_id = ? AND user_id = ?',
    [postId, userId]
  );
  return rows[0] ? rows[0].reaction : null;
};
