import * as categoryService from '../services/categoryService.js';

export const listCategories = async (req, res) => {
  try {
    const data = await categoryService.getAllCategories();
    return res.json({ success: true, message: 'Categories retrieved.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.', data: null });
    }
    const data = await categoryService.createCategory(name);
    return res.status(201).json({ success: true, message: 'Category created.', data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};

// hapus kategori (hanay admin)
export const removeCategory = async (req, res) => {
  try {
    const deleted = await categoryService.deleteCategory(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Category not found.', data: null });
    }
    return res.json({ success: true, message: 'Category deleted.', data: null });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, data: null });
  }
};
