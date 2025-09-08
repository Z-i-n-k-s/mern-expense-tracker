import React, { useEffect, useState, useMemo, useContext } from "react";
import { useSelector } from "react-redux";
import {
  DollarSign,
  Wallet,
  Tag,
  FileText,
  Plus,
  ChevronDown,
  CreditCard,
  Banknote,
} from "lucide-react";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import Context from "../context";



const AddTransactionModal = ({ onClose }) => {
  const wallets = useSelector((state) => state.wallet.wallets);
  const user = useSelector((state) => state?.user?.user);
  const { fetchWallets } = useContext(Context);


  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedWalletId, setSelectedWalletId] = useState(null);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  // Filter categories based on transaction type
  const filteredCategories = useMemo(() => {
    return categories.filter(
      (cat) => cat.type === type || cat.type === "Both" || !cat.type
    );
  }, [categories, type]);

  // Get the selected wallet object
  const selectedWallet = useMemo(() => {
    return wallets?.find((w) => w._id === selectedWalletId);
  }, [wallets, selectedWalletId]);

  // Get the selected category object
  const selectedCategory = useMemo(() => {
    return categories.find((c) => c._id === selectedCategoryId);
  }, [categories, selectedCategoryId]);

  // Fetch categories
  useEffect(() => {
    if (!user?._id) return;
    setLoading(true);
    fetch(SummaryApi.getCategories.url, {
      method: SummaryApi.getCategories.method,
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ userId: user._id }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setCategories(data.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user?._id]);

  // Auto-select wallet (prefer primary or first available)
  useEffect(() => {
    if (wallets && wallets.length > 0) {
      const primaryWallet = wallets.find((w) => w.isPrimary) || wallets[0];
      setSelectedWalletId(primaryWallet._id);
    }
  }, [wallets]);

  // Auto-select appropriate category when type changes
  useEffect(() => {
    if (filteredCategories.length > 0) {
      // Try to keep current selection if it's still valid
      const currentCategoryStillValid = filteredCategories.find(
        (c) => c._id === selectedCategoryId
      );
      if (!currentCategoryStillValid) {
        // Find default category for the type or use first available
        const defaultCategory =
          filteredCategories.find((c) => c.isDefault) || filteredCategories[0];
        setSelectedCategoryId(defaultCategory._id);
      }
    } else {
      setSelectedCategoryId(null);
    }
  }, [filteredCategories, selectedCategoryId]);

  // Validation
  const isFormValid =
    amount && selectedWalletId && selectedCategoryId && Number(amount) > 0;

  const handleSubmit = async () => {
    if (!isFormValid) {
      alert("Please fill all required fields with valid values");
      return;
    }

    const wallet = wallets.find((w) => w._id === selectedWalletId);
    const category = categories.find((c) => c._id === selectedCategoryId);

    // Check if wallet has sufficient balance for expenses
    if (type === "Expense" && wallet.balance < Number(amount)) {
      const proceed = window.confirm(
        `Insufficient balance. Wallet balance: ${wallet.currency} ${wallet.balance}. Continue anyway?`
      );
      if (!proceed) return;
    }

    const transactionData = {
      userId: user._id,
      walletId: selectedWalletId,
      categoryId: selectedCategoryId,
      categoryName: category?.name || "",
      type,
      amount: Number(amount),
      notes: notes.trim(),
      currency: wallet?.currency || "USD",
      walletBalance: {
        before: wallet?.balance || 0,
        after:
          (wallet?.balance || 0) +
          (type === "Income" ? Number(amount) : -Number(amount)),
      },
      categoryAmountSpent: {
        before: category?.amountSpent || 0,
        after:
          (category?.amountSpent || 0) +
          (type === "Expense" ? Number(amount) : 0),
      },
    };

    setLoading(true);

    try {
      const res = await fetch(SummaryApi.createTransaction.url, {
        method: SummaryApi.createTransaction.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(transactionData),
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Transaction added successfully!");

        // Reset form
        setAmount("");
        setNotes("");

        fetchWallets()

        onClose(true);
      } else {
        alert(data.message || "Error adding transaction");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const CustomSelect = ({
    value,
    onChange,
    options,
    placeholder,
    icon: Icon,
    disabled = false,
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedOption = options.find((opt) => opt.value === value);

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`w-full px-4 py-3 rounded-lg border text-left flex items-center justify-between transition-all ${
            disabled
              ? "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed"
              : isOpen
              ? "border-blue-500 ring-2 ring-blue-500 ring-opacity-20"
              : "border-gray-300 hover:border-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          }`}
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-4 h-4 text-gray-500" />}
            <span
              className={selectedOption ? "text-gray-900" : "text-gray-500"}
            >
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
            {options.length === 0 ? (
              <div className="px-4 py-3 text-gray-500 text-sm">
                No options available
              </div>
            ) : (
              options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center gap-3 ${
                    value === option.value
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-900"
                  }`}
                >
                  {option.icon && (
                    <option.icon className="w-4 h-4 text-gray-500" />
                  )}
                  <div className="flex-1">
                    <div className="font-medium">{option.label}</div>
                    {option.subtitle && (
                      <div className="text-xs text-gray-500">
                        {option.subtitle}
                      </div>
                    )}
                  </div>
                  {option.badge && (
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${option.badgeClass}`}
                    >
                      {option.badge}
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  // Prepare wallet options
  const walletOptions =
    wallets?.map((wallet) => ({
      value: wallet._id,
      label: wallet.name,
      subtitle: `${wallet.currency} ${wallet.balance.toFixed(2)}`,
      icon: CreditCard,
      badge: wallet.isPrimary ? "Primary" : null,
      badgeClass: "bg-blue-100 text-blue-700",
    })) || [];

  // Prepare category options
  const categoryOptions = filteredCategories.map((category) => ({
    value: category._id,
    label: category.name,
    subtitle:
      category.description ||
      `Spent: ${category.currency || "USD"} ${(
        category.amountSpent || 0
      ).toFixed(2)}`,
    icon: Tag,
    badge: category.type !== "Both" ? category.type : null,
    badgeClass:
      category.type === "Income"
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-700",
  }));

  if (loading && categories.length === 0) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Transaction Type */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700">
          Transaction Type
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setType("Expense")}
            className={`py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              type === "Expense"
                ? "bg-red-500 text-white shadow-lg shadow-red-500/25"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Banknote className="w-4 h-4" />
            Expense
          </button>
          <button
            onClick={() => setType("Income")}
            className={`py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              type === "Income"
                ? "bg-green-500 text-white shadow-lg shadow-green-500/25"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <DollarSign className="w-4 h-4" />
            Income
          </button>
        </div>
      </div>

      {/* Amount */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <DollarSign className="w-4 h-4" />
          Amount *
        </label>
        <div className="relative">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            className={`w-full px-4 py-3 pl-10 rounded-lg border transition-all ${
              amount && Number(amount) <= 0
                ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                : "border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            }`}
          />
          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
        {amount && Number(amount) <= 0 && (
          <p className="text-red-500 text-xs">Amount must be greater than 0</p>
        )}
      </div>

      {/* Wallet Selection */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Wallet className="w-4 h-4" />
          Wallet *
        </label>
        <CustomSelect
          value={selectedWalletId}
          onChange={setSelectedWalletId}
          options={walletOptions}
          placeholder="Select a wallet"
          icon={Wallet}
          disabled={!wallets || wallets.length === 0}
        />
        {selectedWallet &&
          type === "Expense" &&
          selectedWallet.balance < Number(amount || 0) && (
            <p className="text-amber-600 text-xs flex items-center gap-1">
              ⚠️ Insufficient balance ({selectedWallet.currency}{" "}
              {selectedWallet.balance.toFixed(2)})
            </p>
          )}
      </div>

      {/* Category Selection */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Tag className="w-4 h-4" />
          Category *
          <span className="text-xs text-gray-500">
            ({filteredCategories.length} available)
          </span>
        </label>
        <CustomSelect
          value={selectedCategoryId}
          onChange={setSelectedCategoryId}
          options={categoryOptions}
          placeholder={
            filteredCategories.length === 0
              ? `No ${type.toLowerCase()} categories`
              : "Select a category"
          }
          icon={Tag}
          disabled={filteredCategories.length === 0}
        />
        {filteredCategories.length === 0 && (
          <p className="text-amber-600 text-xs">
            No categories available for {type.toLowerCase()} transactions.
            Create one first.
          </p>
        )}
      </div>

      {/* Notes */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <FileText className="w-4 h-4" />
          Notes (Optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add a description or note..."
          rows={3}
          maxLength={500}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <div className="text-right text-xs text-gray-400">
          {notes.length}/500 characters
        </div>
      </div>

      {/* Transaction Preview */}
      {isFormValid && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-gray-700 text-sm">
            Transaction Preview
          </h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Type:</span>
              <span
                className={`font-medium ${
                  type === "Income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {type}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-medium">
                {selectedWallet?.currency || "USD"} {Number(amount).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Wallet:</span>
              <span className="font-medium">{selectedWallet?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Category:</span>
              <span className="font-medium">{selectedCategory?.name}</span>
            </div>
            {selectedWallet && (
              <div className="flex justify-between pt-1 border-t border-gray-200">
                <span className="text-gray-600">New Balance:</span>
                <span
                  className={`font-medium ${
                    selectedWallet.balance +
                      (type === "Income" ? Number(amount) : -Number(amount)) <
                    0
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {selectedWallet.currency}{" "}
                  {(
                    selectedWallet.balance +
                    (type === "Income" ? Number(amount) : -Number(amount))
                  ).toFixed(2)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={loading || !isFormValid}
        className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2 ${
          loading || !isFormValid
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 active:scale-[0.98] shadow-lg"
        }`}
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Adding Transaction...
          </>
        ) : (
          <>
            <Plus className="w-4 h-4" />
            Add {type}
          </>
        )}
      </button>

      {/* Help Text */}
      <div className="text-center">
        <p className="text-xs text-gray-500">
          Fields marked with * are required
        </p>
      </div>
    </div>
  );
};

export default AddTransactionModal;
