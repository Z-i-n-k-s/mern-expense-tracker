import React, { useState } from "react";
import {
  X,
  Palette,
  DollarSign,
  Tag,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import predefinedColors from "../common/colors";
import currencies from "../common/currencies";
import SummaryApi from "../common";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const AddNewCategory = ({ onClose }) => {
  const [form, setForm] = useState({
    name: "",
    type: "Income",
    icon: "💰",
    color: "#6366f1",
    budgetLimit: "",
    budgetPeriod: "Monthly",
    budgetCurrency: "USD",
  });
  const user = useSelector((state) => state?.user?.user);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleColorSelect = (color) => {
    setForm({ ...form, color });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Category name is required";
    }

    if (!form.icon.trim()) {
      newErrors.icon = "Icon is required";
    }

    if (form.budgetLimit && form.budgetLimit < 0) {
      newErrors.budgetLimit = "Budget limit must be positive";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (!user?._id) {
      console.error("User not found");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(SummaryApi.createCategory.url, {
        method: SummaryApi.createCategory.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          userId: user._id,
          name: form.name,
          type: form.type,
          icon: form.icon || "💰",
          color: form.color || "#6366f1",
          isDefault: false,
          budget: {
            limit: parseFloat(form.budgetLimit) || 0,
            period: form.budgetPeriod || "Monthly",
            currency: form.budgetCurrency || "USD",
            amountSpent: 0,
          },
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Category created successfully!");
        onClose();
      } else {
        console.error("Error creating category:", data.message);
        toast.error("Category Failed to Create !");
      }
    } catch (err) {
      console.error("Error creating category:", err);
      // You might want to show an error message to the user here
    } finally {
      setIsSubmitting(false);
    }
  };
  const iconSuggestions =
    form.type === "Income"
      ? ["💰", "💵", "📈", "💼", "🏦", "💎", "🎯", "⭐"]
      : ["🛒", "🏠", "🚗", "🍽️", "⚡", "📱", "🎬", "💊"];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
              style={{ backgroundColor: form.color }}
            >
              {form.icon || <Tag className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Add Category</h2>
              <p className="text-sm text-gray-500">
                Create a new budget category
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Category Name */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-900">
              Category Name <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              placeholder="e.g., Groceries, Salary, Entertainment"
              value={form.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                errors.name
                  ? "border-red-300 focus:border-red-500"
                  : "border-gray-200 focus:border-blue-500"
              } dark:bg-gray-800 dark:border-gray-700 dark:text-white placeholder-gray-400`}
              required
            />
            {errors.name && (
              <p className="text-red-500 text-xs">{errors.name}</p>
            )}
          </div>

          {/* Type Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-900">
              Category Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  value: "Income",
                  icon: TrendingUp,
                  color: "text-green-600",
                  bg: "bg-green-50",
                  border: "border-green-200",
                },
                {
                  value: "Expense",
                  icon: TrendingDown,
                  color: "text-red-600",
                  bg: "bg-red-50",
                  border: "border-red-200",
                },
              ].map(({ value, icon: Icon, color, bg, border }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setForm({ ...form, type: value })}
                  className={`p-4 rounded-xl border-2 transition-all flex items-center justify-center space-x-2 ${
                    form.type === value
                      ? `${border} ${bg} ${color}`
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{value}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Icon Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-900">
              Icon <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-xl">
              {iconSuggestions.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setForm({ ...form, icon: emoji })}
                  className={`w-10 h-10 rounded-lg transition-all hover:scale-110 ${
                    form.icon === emoji
                      ? "bg-blue-100 ring-2 ring-blue-500 scale-110"
                      : "bg-white hover:bg-gray-100"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <input
              name="icon"
              placeholder="Or type your own emoji"
              value={form.icon}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                errors.icon
                  ? "border-red-300 focus:border-red-500"
                  : "border-gray-200 focus:border-blue-500"
              } bg-white placeholder-gray-400`}
              required
            />
            {errors.icon && (
              <p className="text-red-500 text-xs">{errors.icon}</p>
            )}
          </div>

          {/* Color Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-semibold text-gray-800">
                Choose Color
              </label>
              {/* Selected Color Preview */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-600">Selected:</span>
                <div
                  className="w-8 h-8 rounded-full border-2 border-gray-200 shadow-sm"
                  style={{ backgroundColor: form.color }}
                ></div>
                <span className="text-xs font-mono text-gray-500">
                  {form.color}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {predefinedColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleColorSelect(color)}
                  className={`w-12 h-12 rounded-2xl transition-all transform hover:scale-110 focus:outline-none shadow-lg ${
                    form.color === color
                      ? "ring-4 ring-gray-300 scale-110"
                      : "hover:shadow-xl"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Budget Settings */}
          <div className="space-y-4 p-4 bg-gray-50 rounded-xl">
            <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
              <DollarSign className="w-4 h-4" />
              <span>Budget Settings</span>
            </h3>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Limit
                </label>
                <input
                  type="number"
                  name="budgetLimit"
                  placeholder="Enter amount"
                  value={form.budgetLimit}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    errors.budgetLimit
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-blue-500"
                  } bg-white`}
                />
                {errors.budgetLimit && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.budgetLimit}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Period
                  </label>
                  <select
                    name="budgetPeriod"
                    value={form.budgetPeriod}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Currency
                  </label>

                  <select
                    name="budgetCurrency"
                    value={form.budgetCurrency}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    {currencies.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300"
            >
              Cancel
            </button>
            <button
              disabled={isSubmitting}
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating...</span>
                </>
              ) : (
                <span>Create Category</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewCategory;
