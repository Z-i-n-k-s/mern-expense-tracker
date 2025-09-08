const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    walletId: { type: String, required: true },
    categoryId: String,
    categoryName: String, // fallback if no categoryId

    type: { type: String, enum: ["Income", "Expense"], required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    notes: String,
    status: { type: String, enum: ["pending", "completed", "failed"], default: "completed" },

    // Recurring transaction
    recurring: { type: Boolean, default: false },
    recurringType: { type: String, enum: ["Weekly", "Monthly", "Yearly"] },
    recurringValue: mongoose.Schema.Types.Mixed,

    currency: { type: String, default: "USD" },

    // Snapshot of wallet balance before & after transaction
    walletBalance: {
      before: { type: Number, required: true },
      after: { type: Number, required: true },
    },

    // Snapshot of category amountSpent before & after transaction
    categoryAmountSpent: {
      before: { type: Number, default: 0 },
      after: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

const TransactionModel = mongoose.model("Transaction", transactionSchema);
module.exports = TransactionModel;