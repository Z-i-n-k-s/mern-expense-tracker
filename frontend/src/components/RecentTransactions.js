import React from "react";

const RecentTransactions = ({  formatCurrency, formatDate }) => {//({ transactions, formatCurrency, formatDate }) => {
    const transactions = [
  {
    _id: "txn1",
    type: "Income",
    description: "Freelance Payment",
    amount: 500,
    date: "2025-08-18T10:30:00.000Z",
    category: "Work"
  },
  {
    _id: "txn2",
    type: "Expense",
    description: "Groceries",
    amount: 75,
    date: "2025-08-19T15:20:00.000Z",
    category: "Food"
  },
  {
    _id: "txn3",
    type: "Income",
    description: "Salary",
    amount: 1500,
    date: "2025-08-01T09:00:00.000Z",
    category: "Work"
  },
  {
    _id: "txn4",
    type: "Expense",
    description: "Electricity Bill",
    amount: 120,
    date: "2025-08-15T12:00:00.000Z",
    category: "Utilities"
  },
  {
    _id: "txn5",
    type: "Expense",
    description: "Movie Night",
    amount: 40,
    date: "2025-08-20T20:00:00.000Z",
    category: "Entertainment"
  }
];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <div className="w-8 h-8 bg-purple-100 rounded-xl flex items-center justify-center mr-3">
            <svg
              className="w-4 h-4 text-purple-600"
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
          Recent Transactions
        </h3>
        {transactions.length > 0 && (
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
            Latest {transactions.length}
          </span>
        )}
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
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
          <p className="text-gray-500 font-medium mb-2">
            No transactions yet
          </p>
          <p className="text-sm text-gray-400">
            Start by adding your first transaction
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((txn, index) => (
            <div
              key={txn._id || txn.id || index}
              className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-colors duration-200 group"
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    txn.type === "Income"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {txn.type === "Income" ? (
                    <svg
                      className="w-6 h-6"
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
                  ) : (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M20 12H4"
                      />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {txn.description || "Transaction"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatDate(txn.date)} • {txn.category || "General"}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p
                  className={`text-lg font-bold ${
                    txn.type === "Income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {txn.type === "Income" ? "+" : "-"}
                  {formatCurrency(txn.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentTransactions;