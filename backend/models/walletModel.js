const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    balance: { type: Number, default: 0 },
    type: { type: String,  default: "Cash" },
    currency: { type: String, default: "USD" },
    isDefault: { type: Boolean, default: false },
    color: { type: String, default: "#FFFFFF" }, 
  },
  { timestamps: true }
);

walletSchema.index({ userId: 1, name: 1 }, { unique: true });

const walletModel = mongoose.model("wallet", walletSchema);
module.exports = walletModel;

