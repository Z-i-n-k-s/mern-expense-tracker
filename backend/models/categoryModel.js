const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    type: { type: String, enum: ["Income", "Expense"], required: true },
    icon: { type: String, default: "💰" },  
    color: { type: String, default: "#000000" },
    isDefault: { type: Boolean, default: false },
    
    // Budget fields
    budget: {
      limit: { type: Number, required: true },             
      period: { type: String, enum: ["Monthly", "Yearly"], default: "Monthly" },
      currency: { type: String, default: "USD" },
      amountSpent: { type: Number, default: 0 },           
    },
  },
  { timestamps: true }
);

const categoryModel = mongoose.model("category", categorySchema);

module.exports = categoryModel;
