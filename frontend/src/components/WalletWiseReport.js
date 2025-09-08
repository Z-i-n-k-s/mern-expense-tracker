import React, { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const WalletWiseReport = ({ wallets = [], transactions = [] }) => {
  const walletData = useMemo(() => {
    if (!wallets.length || !transactions.length) return [];

    return wallets.map(wallet => {
      const walletTransactions = transactions.filter(t => t.walletId === wallet._id);
      
      const income = walletTransactions
        .filter(t => t.type?.toLowerCase() === "income")
        .reduce((sum, t) => sum + (t.amount || 0), 0);
      
      const expense = walletTransactions
        .filter(t => t.type?.toLowerCase() === "expense")
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      return {
        name: wallet.name,
        income,
        expense,
        balance: wallet.balance || 0,
        type: wallet.type,
        color: wallet.color,
        currency: wallet.currency || 'BDT',
        transactionCount: walletTransactions.length
      };
    });
  }, [wallets, transactions]);

  const formatCurrency = (amount, currency = 'BDT') => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getWalletIcon = (type) => {
    const icons = {
      'Bank': '🏦',
      'Cash': '💵',
      'Savings': '🏛️',
      'Credit': '💳',
      'Investment': '📈',
      'Digital': '💻'
    };
    return icons[type] || '👛';
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const walletInfo = walletData.find(w => w.name === label);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4">
          <p className="font-semibold text-gray-800 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey === 'income' ? '📈' : entry.dataKey === 'expense' ? '📉' : '💰'} {entry.name}: {formatCurrency(entry.value, walletInfo?.currency)}
            </p>
          ))}
          <div className="border-t border-gray-200 mt-2 pt-2">
            <p className="text-xs text-gray-500">
              {walletInfo?.transactionCount || 0} transactions
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const totalBalance = walletData.reduce((sum, wallet) => sum + wallet.balance, 0);
  const totalWallets = wallets.length;

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-xl border border-gray-100 p-8 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Wallet Performance</h2>
          <p className="text-gray-600">Monitor your accounts and balances</p>
        </div>
        <div className="flex space-x-4">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-4 text-white text-center">
            <p className="text-sm opacity-90">Total Wallets</p>
            <p className="text-xl font-bold">{totalWallets}</p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-4 text-white text-center">
            <p className="text-sm opacity-90">Combined Balance</p>
            <p className="text-xl font-bold">{formatCurrency(totalBalance)}</p>
          </div>
        </div>
      </div>

      {walletData.length > 0 ? (
        <>
          {/* Wallet Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {walletData.map((wallet, index) => (
              <div
                key={wallet.name}
                className="bg-white rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ 
                  borderLeft: `4px solid ${wallet.color}`,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{getWalletIcon(wallet.type)}</div>
                    <div>
                      <h3 className="font-semibold text-gray-800 truncate">{wallet.name}</h3>
                      <p className="text-sm text-gray-500">{wallet.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Balance</p>
                    <p className={`text-lg font-bold ${
                      wallet.balance >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {formatCurrency(wallet.balance, wallet.currency)}
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-xl">
                    <p className="text-xs text-gray-600 mb-1">Income</p>
                    <p className="text-sm font-semibold text-green-600">
                      {formatCurrency(wallet.income, wallet.currency)}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-xl">
                    <p className="text-xs text-gray-600 mb-1">Expense</p>
                    <p className="text-sm font-semibold text-red-600">
                      {formatCurrency(wallet.expense, wallet.currency)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center">
                    {wallet.transactionCount} transactions
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">
              Wallet Comparison
            </h3>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={walletData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  barCategoryGap="20%"
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    axisLine={{ stroke: '#E5E7EB' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    axisLine={{ stroke: '#E5E7EB' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="circle"
                  />
                  <Bar 
                    dataKey="income" 
                    name="Income" 
                    fill="#10B981" 
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="expense" 
                    name="Expense" 
                    fill="#EF4444" 
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="balance" 
                    name="Current Balance" 
                    fill="#3B82F6" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">👛</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Wallet Data Available</h3>
          <p className="text-gray-500">Create wallets and add transactions to see detailed wallet performance</p>
        </div>
      )}
    </div>
  );
};

export default WalletWiseReport;