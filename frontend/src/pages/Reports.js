import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import SummaryApi from "../common";
import WalletWiseReport from "../components/WalletWiseReport";
import CategoriWiseReport from "../components/CategoriWiseReport";
import IncomeExpenseReport from "../components/IncomeExpenseReport";

const Reports = () => {
  const user = useSelector((state) => state?.user?.user);
  const wallets = useSelector((state) => state.wallet.wallets);

  const [transactions, setTransactions] = useState([]);
  const [transactionsLoading, setTransactionsLoading] = useState(false);

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  console.log(wallets)

  // ✅ Fetch Transactions
  useEffect(() => {
    if (!user?._id) return;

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

    fetchTransactions();
  }, [user?._id]);

  // ✅ Fetch Categories
  useEffect(() => {
    if (!user?._id) return;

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

    fetchCategories();
  }, [user?._id]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Reports</h2>

      {/* Loading States */}
      {transactionsLoading || categoriesLoading ? (
        <div className="text-center py-6 text-gray-500">Loading reports...</div>
      ) : (
        <>
          <IncomeExpenseReport transactions={transactions} />
          <WalletWiseReport wallets={wallets} transactions={transactions} />
          <CategoriWiseReport categories={categories} transactions={transactions} />
        </>
      )}
    </div>
  );
};

export default Reports;
