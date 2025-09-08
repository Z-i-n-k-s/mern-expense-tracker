const TransactionModel = require("../../models/transactionModel");

// ✅ Get transactions by userId & walletId (from body)
async function getTransactionsByUserAndWalletController(req, res) {
  try {
    const { walletId } = req.body;

    if (!walletId) {
      return res.status(400).json({
        message: "Wallet ID is required in body",
        error: true,
        success: false,
      });
    }

    const transactions = await TransactionModel.find({
      userId: req.userId,
      walletId,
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

module.exports = getTransactionsByUserAndWalletController;
