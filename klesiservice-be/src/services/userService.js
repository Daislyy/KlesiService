import pool from '../config/db.js';
import bcrypt from 'bcrypt';

export const getAllUsers = async () => {
  const [rows] = await pool.query(
    'SELECT id, name, email, role, is_active, created_at FROM users ORDER BY created_at DESC'
  );
  return rows;
};


export const createUser = async ({ name, email, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, role || 'user']
  );
  return { id: result.insertId, name, email, role: role || 'user' };
};


export const updateUser = async (id, { name, email, role, is_active = 1 }) => {
  const [result] = await pool.query(
    'UPDATE users SET name = ?, email = ?, role = ?, is_active = ? WHERE id = ?',
    [name, email, role, is_active, id]
  );
  
  if (result.affectedRows === 0) throw new Error('User not found.');
  return { id, name, email, role, is_active };
};


export const updateUserRole = async (id, role) => {
  const allowedRoles = ['user', 'admin', 'super_admin'];
  if (!allowedRoles.includes(role)) {
    throw new Error(`Invalid role. Must be one of: ${allowedRoles.join(', ')}`);
  }

  await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, id]);
  return { id, role };
};


export const deleteUser = async (id) => {
  const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
  if (result.affectedRows === 0) throw new Error('User not found.');
  return { id };
};


export const getCategories = async () => {
  const [rows] = await pool.query('SELECT * FROM categories');
  return rows;
};
