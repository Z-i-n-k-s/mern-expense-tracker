const TransactionModel = require("../../models/transactionModel");

// ✅ Get all transactions by userId
async function getTransactionsByUserController(req, res) {
  try {
    const transactions = await TransactionModel.find({
      userId: req.userId,
    }).sort({ date: -1 });

    res.status(200).json({
      data: transactions,
      error: false,
      success: true,
      message: "Transactions fetched successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = getTransactionsByUserController;
