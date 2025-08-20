const categoryModel = require("../../models/categoryModel");

// ✅ Get Categories by userId
async function getCategoriesByUserController(req, res) {
  try {
    const { userId } = req.body; // take from body

    if (!userId) {
      return res.status(400).json({
        message: "userId is required",
        error: true,
        success: false,
      });
    }

    const categories = await categoryModel.find({ userId });

    res.status(200).json({
      data: categories,
      error: false,
      success: true,
      message: "Categories fetched successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = getCategoriesByUserController;
