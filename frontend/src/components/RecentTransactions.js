import React, { useState, useMemo } from "react";
import AddTransactionModal from "./AddTransactionModal";

const RecentTransactions = ({
  transactions,
  loading,
  formatCurrency,
  formatDate,
  itemsPerPage = 5, // New prop for controlling items per page
  onRefresh,
}) => {
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Extract transactions from the data structure if needed
  const transactionList = transactions?.data || transactions || [];

  // Pagination calculations
  const totalPages = Math.ceil(transactionList.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTransactions = transactionList.slice(startIndex, endIndex);

  // Reset to page 1 when transactions change
  React.useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [transactionList.length, totalPages, currentPage]);

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToPrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show smart pagination with ellipsis
      if (currentPage <= 3) {
        // Show first few pages
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Show last few pages
        pages.push(1);
        pages.push("ellipsis");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show middle pages
        pages.push(1);
        pages.push("ellipsis");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const getTransactionIcon = (type) => {
    if (type === "Income") {
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M7 11l5-5m0 0l5 5m-5-5v12"
          />
        </svg>
      );
    }
    return (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M17 13l-5 5m0 0l-5-5m5 5V6"
        />
      </svg>
    );
  };

  const getCategoryIcon = (categoryName) => {
    const category = categoryName?.toLowerCase() || "";

    if (category.includes("food") || category.includes("restaurant")) {
      return (
        <svg
          className="w-4 h-4"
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
      );
    }
    if (category.includes("transport") || category.includes("car")) {
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 9l4-4 4 4m0 6l-4 4-4-4"
          />
        </svg>
      );
    }
    if (category.includes("shopping") || category.includes("retail")) {
      return (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      );
    }

    // Default icon
    return (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 shadow-sm">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Recent Transactions
              </h3>
              <p className="text-sm text-gray-500">
                Your latest financial activity
                {transactionList.length > 0 && (
                  <span className="ml-2">({transactionList.length} total)</span>
                )}
              </p>
            </div>
          </div>

          {transactionList.length > 0 && !loading && (
            <div className="flex items-center space-x-3">
              <span className="text-xs text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full font-semibold border border-purple-100">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setShowTransactionModal(true)}
                className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
              >
                <svg
                  className="w-4 h-4 mr-2"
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
                Add New
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-2xl mb-4 animate-pulse">
              <svg
                className="w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-gray-600 font-medium">Loading transactions...</p>
            <div className="mt-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl animate-pulse"
                >
                  <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                </div>
              ))}
            </div>
          </div>
        ) : transactionList.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-700 mb-2">
              No transactions yet
            </h4>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Get started by recording your first income or expense transaction
            </p>
            <button
              onClick={() => setShowTransactionModal(true)}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <svg
                className="w-5 h-5 mr-2"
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
              Add First Transaction
            </button>
          </div>
        ) : (
          <>
            {/* Transactions List */}
            <div className="space-y-2">
              {currentTransactions.map((txn, index) => (
                <div
                  key={txn._id || index}
                  className="group flex items-center justify-between p-5 bg-white hover:bg-gray-50 rounded-2xl transition-all duration-200 border border-gray-100 hover:border-gray-200 hover:shadow-md"
                >
                  <div className="flex items-center space-x-4">
                    {/* Transaction Type Icon */}
                    <div
                      className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${
                        txn.type === "Income"
                          ? "bg-gradient-to-br from-green-50 to-green-100 text-green-600 border border-green-200"
                          : "bg-gradient-to-br from-red-50 to-red-100 text-red-600 border border-red-200"
                      }`}
                    >
                      {getTransactionIcon(txn.type)}
                      {/* Category mini icon */}
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center">
                        <div className="text-gray-500">
                          {getCategoryIcon(txn.categoryName)}
                        </div>
                      </div>
                    </div>

                    {/* Transaction Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors truncate">
                          {txn.notes || "Transaction"}
                        </p>
                        {txn.recurring && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                            <svg
                              className="w-3 h-3 mr-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                              />
                            </svg>
                            Recurring
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-3 text-sm">
                        <span className="text-gray-500 flex items-center">
                          <svg
                            className="w-4 h-4 mr-1.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          {formatDate
                            ? formatDate(txn.date)
                            : new Date(txn.date).toLocaleDateString()}
                        </span>

                        <span className="text-gray-300">•</span>

                        <span className="text-gray-600 font-medium flex items-center">
                          <div className="w-2 h-2 rounded-full bg-gray-400 mr-2"></div>
                          {txn.categoryName || "Uncategorized"}
                        </span>

                        {txn.status && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                txn.status === "completed"
                                  ? "bg-green-50 text-green-700 border border-green-200"
                                  : "bg-yellow-50 text-yellow-700 border border-yellow-200"
                              }`}
                            >
                              <div
                                className={`w-2 h-2 rounded-full mr-1.5 ${
                                  txn.status === "completed"
                                    ? "bg-green-400"
                                    : "bg-yellow-400"
                                }`}
                              ></div>
                              {txn.status.charAt(0).toUpperCase() +
                                txn.status.slice(1)}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Wallet Balance Change Indicator */}
                      {txn.walletBalance && (
                        <div className="mt-2 text-xs text-gray-500 flex items-center">
                          <svg
                            className="w-3 h-3 mr-1"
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
                          Balance:{" "}
                          {formatCurrency
                            ? formatCurrency(
                                txn.walletBalance.before,
                                txn.currency
                              )
                            : `${txn.walletBalance.before} ${txn.currency}`}
                          →{" "}
                          {formatCurrency
                            ? formatCurrency(
                                txn.walletBalance.after,
                                txn.currency
                              )
                            : `${txn.walletBalance.after} ${txn.currency}`}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right ml-4">
                    <p
                      className={`text-xl font-bold transition-colors ${
                        txn.type === "Income"
                          ? "text-green-600 group-hover:text-green-700"
                          : "text-red-600 group-hover:text-red-700"
                      }`}
                    >
                      {txn.type === "Income" ? "+" : "-"}
                      {formatCurrency
                        ? formatCurrency(txn.amount, txn.currency)
                        : `${txn.amount} ${txn.currency}`}
                    </p>

                    {/* Amount in smaller text for context */}
                    <p className="text-xs text-gray-400 mt-1">
                      {txn.currency || "BDT"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  {/* Results Summary */}
                  <div className="text-sm text-gray-600">
                    Showing{" "}
                    <span className="font-medium text-gray-900">
                      {startIndex + 1}
                    </span>{" "}
                    to{" "}
                    <span className="font-medium text-gray-900">
                      {Math.min(endIndex, transactionList.length)}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-gray-900">
                      {transactionList.length}
                    </span>{" "}
                    transactions
                  </div>

                  {/* Pagination Navigation */}
                  <div className="flex items-center space-x-2">
                    {/* Previous Button */}
                    <button
                      onClick={goToPrevious}
                      disabled={currentPage === 1}
                      className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        currentPage === 1
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                      Previous
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center space-x-1">
                      {getPageNumbers().map((page, index) => (
                        <React.Fragment key={index}>
                          {page === "ellipsis" ? (
                            <span className="px-3 py-2 text-gray-400">...</span>
                          ) : (
                            <button
                              onClick={() => goToPage(page)}
                              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
                                currentPage === page
                                  ? "bg-purple-600 text-white shadow-md"
                                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                              }`}
                            >
                              {page}
                            </button>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={goToNext}
                      disabled={currentPage === totalPages}
                      className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        currentPage === totalPages
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      Next
                      <svg
                        className="w-4 h-4 ml-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Items per page selector */}
                <div className="mt-4 flex items-center justify-center">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>Show:</span>
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        // This would need to be handled by parent component
                        // You can add an onItemsPerPageChange prop if needed
                        console.log("Items per page changed:", e.target.value);
                      }}
                      className="border border-gray-200 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                    </select>
                    <span>per page</span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Action Buttons - Only show if there are transactions */}
      {transactionList.length > 0 && !loading && (
        <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
          <div className="flex justify-center space-x-3">
            <button
              onClick={() => setShowTransactionModal(true)}
              className="flex items-center justify-center px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl border border-gray-200 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 group"
            >
              <svg
                className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform duration-200"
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
      )}

      {/* Enhanced Modal */}
      {showTransactionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-md relative shadow-2xl transform transition-all duration-300 scale-100 max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-purple-600">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-3">
                  <svg
                    className="w-4 h-4 text-white"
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
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Add Transaction
                </h3>
              </div>
              <button
                onClick={() => setShowTransactionModal(false)}
                className="w-8 h-8 flex items-center justify-center text-white text-opacity-70 hover:text-white hover:bg-white hover:bg-opacity-20 rounded-xl transition-all duration-200"
              >
                <svg
                  className="w-5 h-5"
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

            {/* Modal Content - Scrollable */}
            <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="p-6">
                <AddTransactionModal
                  onClose={(added) => {
                    setShowTransactionModal(false);
                    if (added && onRefresh) {
                      onRefresh(); // 🔹 actually call the refresh function
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentTransactions;
