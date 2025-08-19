const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    walletId: { type: String, required: true },
    categoryId: String,
    categoryName: String,          // fallback if no categoryId
    type: { type: String, enum: ["Income", "Expense"], required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    notes: String,
    status: { type: String, enum: ["pending", "completed", "failed"], default: "completed" },

    // Recurring transaction
    recurring: { type: Boolean, default: false },
    recurringType: { type: String, enum: ["Weekly", "Monthly", "Yearly"] },
    recurringValue: mongoose.Schema.Types.Mixed, 
    // Weekly: ["Mon","Wed"], Monthly: 1-31, Yearly: "2025-12-25"

    currency: { type: String, default: "USD" },
  },
  { timestamps: true }
);

const transactionModel = mongoose.model("transaction", transactionSchema);
module.exports = transactionModel;
