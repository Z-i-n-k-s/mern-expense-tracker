import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const IncomeExpenseReport = ({ transactions = [] }) => {
  const { totalIncome, totalExpense, balance, chartData, hasData } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type?.toLowerCase() === "income")
      .reduce((sum, t) => sum + (t.amount || 0), 0);

    const expense = transactions
      .filter((t) => t.type?.toLowerCase() === "expense")
      .reduce((sum, t) => sum + (t.amount || 0), 0);

    const data = income > 0 || expense > 0 ? [
      { name: "Income", value: income, color: "#10B981" },
      { name: "Expense", value: expense, color: "#EF4444" },
    ] : [];

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      chartData: data,
      hasData: income > 0 || expense > 0
    };
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
          <p className="font-medium" style={{ color: data.payload.color }}>
            {data.name}
          </p>
          <p className="text-sm text-gray-600">
            Amount: <span className="font-semibold">{formatCurrency(data.value)}</span>
          </p>
          <p className="text-sm text-gray-600">
            Percentage: <span className="font-semibold">
              {((data.value / (totalIncome + totalExpense)) * 100).toFixed(1)}%
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl border border-gray-100 p-8 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Income vs Expense Overview</h2>
          <p className="text-gray-600">Track your financial performance at a glance</p>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-4">
          <div className="text-white text-center">
            <p className="text-sm opacity-90">Net Balance</p>
            <p className="text-xl font-bold">
              {formatCurrency(balance)}
            </p>
          </div>
        </div>
      </div>

      {hasData ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Summary Cards */}
          <div className="space-y-6">
            {/* Income Card */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <h3 className="text-lg font-semibold text-gray-800">Total Income</h3>
                  </div>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(totalIncome)}
                  </p>
                </div>
                <div className="text-4xl">💰</div>
              </div>
            </div>

            {/* Expense Card */}
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <h3 className="text-lg font-semibold text-gray-800">Total Expense</h3>
                  </div>
                  <p className="text-3xl font-bold text-red-600">
                    {formatCurrency(totalExpense)}
                  </p>
                </div>
                <div className="text-4xl">💸</div>
              </div>
            </div>

            {/* Balance Card */}
            <div className={`bg-gradient-to-r ${
              balance >= 0 
                ? 'from-blue-50 to-indigo-50 border-blue-200' 
                : 'from-orange-50 to-red-50 border-orange-200'
            } border rounded-2xl p-6 transition-all duration-300 hover:shadow-lg`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`w-3 h-3 rounded-full ${
                      balance >= 0 ? 'bg-blue-500' : 'bg-orange-500'
                    }`}></div>
                    <h3 className="text-lg font-semibold text-gray-800">Net Balance</h3>
                  </div>
                  <p className={`text-3xl font-bold ${
                    balance >= 0 ? 'text-blue-600' : 'text-orange-600'
                  }`}>
                    {formatCurrency(balance)}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    {balance >= 0 ? 'You\'re in the positive!' : 'Consider reducing expenses'}
                  </p>
                </div>
                <div className="text-4xl">
                  {balance >= 0 ? '📈' : '📉'}
                </div>
              </div>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Distribution</h3>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    innerRadius={60}
                    paddingAngle={2}
                    label={({name, percent}) => `${name}: ${(percent * 100).toFixed(1)}%`}
                    labelLine={false}
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={index} 
                        fill={entry.color}
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36}
                    iconType="circle"
                    wrapperStyle={{
                      paddingTop: '20px',
                      fontSize: '14px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Financial Data Available</h3>
          <p className="text-gray-500">Start adding transactions to see your income and expense overview</p>
        </div>
      )}
    </div>
  );
};

export default IncomeExpenseReport;