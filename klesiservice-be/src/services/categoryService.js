import pool from '../config/db.js';

export const getAllCategories = async () => {
  const [rows] = await pool.query(`SELECT id, name FROM categories ORDER BY id ASC`);
  return rows;
};
export const createCategory = async (name) => {
  const [result] = await pool.query(`INSERT INTO categories (name) VALUES (?)`, [name]);
  return { id: result.insertId, name };
};
export const deleteCategory = async (id) => {
  const [result] = await pool.query(`DELETE FROM categories WHERE id = ?`, [id]);
  return result.affectedRows > 0;
};
