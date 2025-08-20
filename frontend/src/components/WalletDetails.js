import React, { useMemo } from "react";
import MonthlySummary from "./MonthlySummary"; // Import the new component

const WalletDetails = ({
  selectedWallet,
  setSelectedWallet,
  setShowDetails,
}) => {
  // ✅ derive details directly from selectedWallet
  const walletDetails = useMemo(() => {
    if (!selectedWallet) return null;

    const transactions = selectedWallet.transactions || [];

    // filter this month's transactions
    const now = new Date();
    const thisMonthTxns = transactions.filter((txn) => {
      const txnDate = new Date(txn.date);
      return (
        txnDate.getMonth() === now.getMonth() &&
        txnDate.getFullYear() === now.getFullYear()
      );
    });

    const income = thisMonthTxns
      .filter((t) => t.type === "Income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = thisMonthTxns
      .filter((t) => t.type === "Expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      thisMonth: {
        income,
        expenses,
        net: income - expenses,
      },
      recentTransactions: transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5), // latest 5 txns
    };
  }, [selectedWallet]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: selectedWallet?.currency || "USD",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  if (!selectedWallet) return null;

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500 fade-in">
      {/* Header */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="relative">
          {/* Header Background */}
          <div
            className="px-8 py-6 relative"
            style={{
              background: `linear-gradient(135deg, ${
                selectedWallet.color || "#3B82F6"
              } 0%, ${
                selectedWallet.color ? `${selectedWallet.color}DD` : "#1E40AF"
              } 100%)`,
            }}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">
                    {selectedWallet.name}
                  </h2>
                  <p className="text-white/80 text-sm capitalize">
                    {selectedWallet.type} Wallet
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowDetails(false)}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm flex items-center justify-center transition-all duration-200 group"
              >
                <svg
                  className="w-5 h-5 text-white group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Balance Section */}
          <div className="px-8 py-6 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-500 mb-2">
                Current Balance
              </p>
              <div className="flex items-center justify-center space-x-2">
                <span className="text-4xl font-bold text-gray-900">
                  {formatCurrency(selectedWallet.balance)}
                </span>
                {selectedWallet.isDefault && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 ml-3">
                    <svg
                      className="w-3 h-3 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Default
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Summary - Now using the separate component */}
        <MonthlySummary 
          walletDetails={walletDetails}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
        />

        {/* Action Buttons */}
        <div className="px-8 py-6 bg-gray-50 border-t border-gray-100">
          <div className="flex justify-center">
            <button className="flex items-center justify-center px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl border border-gray-200 transition-all duration-200 group">
              <svg
                className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add Transaction
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletDetails;