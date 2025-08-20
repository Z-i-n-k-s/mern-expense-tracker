const categoryModel = require("../../models/categoryModel");

// ✅ Create Category
async function createCategoryController(req, res) {
  try {
    const { name, type, icon, color, isDefault, budget } = req.body;

    if (!name || !type) {
      return res.status(400).json({
        message: "Name and type are required",
        error: true,
        success: false,
      });
    }

    const newCategory = new categoryModel({
      userId: req.userId, // set by middleware
      name,
      type,
      icon,
      color,
      isDefault,
      budget,
    });

    const savedCategory = await newCategory.save();

    res.status(201).json({
      data: savedCategory,
      error: false,
      success: true,
      message: "Category created successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = createCategoryController;
