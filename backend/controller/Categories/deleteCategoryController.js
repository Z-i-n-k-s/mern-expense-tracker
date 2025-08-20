const categoryModel = require("../../models/categoryModel");

// ✅ Delete Category
async function deleteCategoryController(req, res) {
  try {
    const { categoryId, userId } = req.body; // both from body

    if (!categoryId || !userId) {
      return res.status(400).json({
        message: "categoryId and userId are required",
        error: true,
        success: false,
      });
    }

    const deletedCategory = await categoryModel.findOneAndDelete({
      _id: categoryId,
      userId: userId,
    });

    if (!deletedCategory) {
      return res.status(404).json({
        message: "Category not found or not authorized",
        error: true,
        success: false,
      });
    }

    res.status(200).json({
      
      error: false,
      success: true,
      message: "Category deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = deleteCategoryController;
