const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true }, // e.g., Cash, Bank of America
    balance: { type: Number, default: 0 },
    type: { type: String, enum: ["Cash", "Bank", "Card", "Wallet"], default: "Cash" },
    currency: { type: String, default: "USD" },
  },
  { timestamps: true }
);

// User-specific unique constraint: (userId + name) must be unique
walletSchema.index({ userId: 1, name: 1 }, { unique: true });

const walletModel = mongoose.model("wallet", walletSchema);
module.exports = walletModel;
