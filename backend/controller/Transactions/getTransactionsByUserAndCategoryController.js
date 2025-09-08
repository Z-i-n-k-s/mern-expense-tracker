const TransactionModel = require("../../models/transactionModel");

// Get transactions by userId & categoryId
async function getTransactionsByUserAndCategoryController(req, res) {
  try {
    const { categoryId } = req.body;

    if (!categoryId) {
      return res.status(400).json({
        message: "Category ID is required in body",
        error: true,
        success: false,
      });
    }

    // Ensure userId is coming from auth middleware
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized: userId not found",
        error: true,
        success: false,
      });
    }

    const transactions = await TransactionModel.find({
      userId: String(req.userId),
      categoryId: String(categoryId),
    }).sort({ date: -1 });

    res.status(200).json({
      data: transactions,
      error: false,
      success: true,
      message: "Transactions fetched successfully",
    });
  } catch (err) {
    console.error("Error fetching transactions:", err);
    res.status(500).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = getTransactionsByUserAndCategoryController;
