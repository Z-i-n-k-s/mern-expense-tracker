import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import WalletCategory from "../components/WalletCategory";
import RecentTransactions from "../components/RecentTransactions";
import SummaryApi from "../common";

const Home = () => {
  const user = useSelector((state) => state?.user?.user);
  const wallets = useSelector((state) => state.wallet.wallets);

  const [transactions, setTransactions] = useState([]);
  const [transactionsLoading, setTransactionsLoading] = useState(false);

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  // Utility functions
  const formatDate = (date) => new Date(date).toLocaleDateString();
  const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

  // Calculate wallet summary
  const calculateWalletSummary = () => {
    if (!wallets || wallets.length === 0) {
      return { totalBalance: 0, totalWallets: 0, totalCategories: categories.length };
    }

    const totalBalance = wallets.reduce((sum, wallet) => sum + (wallet.balance || 0), 0);
    return {
      totalBalance,
      totalWallets: wallets.length,
      totalCategories: categories.length
    };
  };

  const fetchTransactions = async () => {
    setTransactionsLoading(true);
    try {
      const response = await fetch(SummaryApi.getTransactionsByUser.url, {
        method: SummaryApi.getTransactionsByUser.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: user._id }),
      });
      const data = await response.json();
      if (data.success && Array.isArray(data.data)) {
        setTransactions(data.data);
      } else {
        setTransactions([]);
      }
    } catch (err) {
      console.error("Error fetching transactions:", err);
      setTransactions([]);
    } finally {
      setTransactionsLoading(false);
    }
  };

  const fetchCategories = async () => {
    setCategoriesLoading(true);
    try {
      const response = await fetch(SummaryApi.getCategories.url, {
        method: SummaryApi.getCategories.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: user._id }),
      });
      const data = await response.json();
      if (data.success && Array.isArray(data.data)) {
        setCategories(data.data);
      } else {
        setCategories([]);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchTransactions();
      fetchCategories();
    }
  }, [user?._id]);

  const walletSummary = calculateWalletSummary();

  return (
    <>
      {/* Wallet Summary Header */}
      <div className="bg-white border border-gray-200 p-8 rounded-lg mb-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {user?.name || 'User'}!</h1>
            <p className="text-gray-600">Here's your financial overview</p>
          </div>
          <div className="text-center md:text-right">
            <div className="text-4xl font-bold text-gray-900 mb-1">{formatCurrency(walletSummary.totalBalance)}</div>
            <div className="text-gray-500 text-sm font-medium">Total Balance</div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-8 mt-8 pt-6 border-t border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800 mb-1">{walletSummary.totalWallets}</div>
            <div className="text-gray-500 text-sm font-medium">Active Wallets</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800 mb-1">{walletSummary.totalCategories}</div>
            <div className="text-gray-500 text-sm font-medium">Categories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800 mb-1">{transactions.length}</div>
            <div className="text-gray-500 text-sm font-medium">Recent Transactions</div>
          </div>
        </div>
      </div>

      <WalletCategory categories={categories} wallet={wallets} />

      <div className="mt-8">
        <RecentTransactions
          transactions={transactions}
          loading={transactionsLoading}
          formatDate={formatDate}
          formatCurrency={formatCurrency}
          onRefresh={fetchTransactions}
        />
      </div>
    </>
  );
};

export default Home;