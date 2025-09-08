const TransactionModel = require("../../models/transactionModel");
const WalletModel = require("../../models/walletModel");
const CategoryModel = require("../../models/categoryModel");

// ✅ Create Transaction + Update Wallet & Category
async function createTransactionController(req, res) {
  try {
    const {
      walletId,
      categoryId,
      categoryName,
      type,
      amount,
      date,
      notes,
      status,
      recurring,
      recurringType,
      recurringValue,
      currency,
    } = req.body;

    if (!walletId || !type || !amount) {
      return res.status(400).json({
        message: "Wallet, type and amount are required",
        error: true,
        success: false,
      });
    }

    // --- 1. Get Wallet ---
    const wallet = await WalletModel.findOne({
      _id: walletId,
      userId: req.userId,
    });
    if (!wallet) {
      return res.status(404).json({
        message: "Wallet not found",
        error: true,
        success: false,
      });
    }

    // --- 2. Get Category (if provided) ---
    let category = null;
    if (categoryId) {
      category = await CategoryModel.findOne({
        _id: categoryId,
        userId: req.userId,
      });
    }

    // --- 3. Update balances ---
    const walletBefore = wallet.balance;
    let walletAfter = walletBefore;

    if (type === "Income") {
      walletAfter += amount;
    } else if (type === "Expense") {
      walletAfter -= amount;
    }

    // category spent tracking
    let categoryBefore = category ? category.budget.amountSpent : 0;
    let categoryAfter = categoryBefore;
    if (category && type === "Expense") {
      categoryAfter += amount;
      category.budget.amountSpent = categoryAfter;
      await category.save();
    }

    // update wallet

    wallet.balance = walletAfter;
    await wallet.save();

    // --- 4. Create Transaction ---
    const newTransaction = new TransactionModel({
      userId: req.userId,
      walletId,
      categoryId,
      categoryName: category ? category.name : categoryName,
      type,
      amount,
      date,
      notes,
      status,
      recurring,
      recurringType,
      recurringValue,
      currency: currency || wallet.currency,
      walletBalance: { before: walletBefore, after: walletAfter },
      categoryAmountSpent: { before: categoryBefore, after: categoryAfter },
    });

    const savedTransaction = await newTransaction.save();

    res.status(201).json({
      data: savedTransaction,
      error: false,
      success: true,
      message: "Transaction created successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = createTransactionController;
