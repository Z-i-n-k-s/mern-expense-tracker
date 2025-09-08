import React, { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const CategoriWiseReport = ({ categories = [], transactions = [] }) => {
  const { categoryData, totalSpent, totalBudget, hasData } = useMemo(() => {
    if (!categories.length || !transactions.length) {
      return { categoryData: [], totalSpent: 0, totalBudget: 0, hasData: false };
    }

    const data = categories.map(category => {
      const categoryTransactions = transactions.filter(t => t.categoryId === category._id);
      
      const spent = categoryTransactions
        .filter(t => t.type?.toLowerCase() === "expense")
        .reduce((sum, t) => sum + (t.amount || 0), 0);
      
      const income = categoryTransactions
        .filter(t => t.type?.toLowerCase() === "income")
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const budgetLimit = category.budget?.limit || 0;
      const budgetUtilization = budgetLimit > 0 ? (spent / budgetLimit) * 100 : 0;

      return {
        name: category.name,
        spent,
        income,
        budget: budgetLimit,
        utilization: budgetUtilization,
        type: category.type,
        icon: category.icon,
        color: category.color,
        period: category.budget?.period || 'Monthly',
        currency: category.budget?.currency || 'BDT',
        transactionCount: categoryTransactions.length,
        isOverBudget: spent > budgetLimit && budgetLimit > 0
      };
    }).filter(cat => cat.spent > 0 || cat.income > 0 || cat.budget > 0);

    const totalSpentAmount = data.reduce((sum, cat) => sum + cat.spent, 0);
    const totalBudgetAmount = data.reduce((sum, cat) => sum + cat.budget, 0);

    return {
      categoryData: data,
      totalSpent: totalSpentAmount,
      totalBudget: totalBudgetAmount,
      hasData: data.length > 0
    };
  }, [categories, transactions]);

  const formatCurrency = (amount, currency = 'BDT') => {
    return new Intl.NumberFormat('en-BD', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const pieChartData = categoryData
    .filter(cat => cat.spent > 0)
    .map(cat => ({
      name: cat.name,
      value: cat.spent,
      color: cat.color,
      icon: cat.icon
    }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const categoryInfo = categoryData.find(c => c.name === label);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg">{categoryInfo?.icon}</span>
            <p className="font-semibold text-gray-800">{label}</p>
          </div>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey === 'spent' ? '💸' : entry.dataKey === 'income' ? '💰' : '🎯'} {entry.name}: {formatCurrency(entry.value, categoryInfo?.currency)}
            </p>
          ))}
          {categoryInfo && (
            <div className="border-t border-gray-200 mt-2 pt-2">
              <p className="text-xs text-gray-500">
                Budget Utilization: {categoryInfo.utilization.toFixed(1)}%
              </p>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = ((data.value / totalSpent) * 100).toFixed(1);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <span>{data.payload.icon}</span>
            <p className="font-medium text-gray-800">{data.name}</p>
          </div>
          <p className="text-sm text-gray-600">
            Amount: <span className="font-semibold">{formatCurrency(data.value)}</span>
          </p>
          <p className="text-sm text-gray-600">
            Share: <span className="font-semibold">{percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Sample data for demonstration
  const sampleCategories = [
    { _id: '1', name: 'Food & Dining', type: 'Expense', icon: '🍽️', color: '#FF6B6B', budget: { limit: 15000, period: 'Monthly', currency: 'BDT' } },
    { _id: '2', name: 'Transportation', type: 'Expense', icon: '🚗', color: '#4ECDC4', budget: { limit: 8000, period: 'Monthly', currency: 'BDT' } },
    { _id: '3', name: 'Entertainment', type: 'Expense', icon: '🎬', color: '#45B7D1', budget: { limit: 5000, period: 'Monthly', currency: 'BDT' } },
    { _id: '4', name: 'Shopping', type: 'Expense', icon: '🛍️', color: '#96CEB4', budget: { limit: 10000, period: 'Monthly', currency: 'BDT' } },
    { _id: '5', name: 'Salary', type: 'Income', icon: '💼', color: '#FECA57', budget: { limit: 0, period: 'Monthly', currency: 'BDT' } },
  ];

  const sampleTransactions = [
    { _id: '1', categoryId: '1', amount: 1200, type: 'expense' },
    { _id: '2', categoryId: '1', amount: 800, type: 'expense' },
    { _id: '3', categoryId: '2', amount: 500, type: 'expense' },
    { _id: '4', categoryId: '2', amount: 1200, type: 'expense' },
    { _id: '5', categoryId: '3', amount: 2000, type: 'expense' },
    { _id: '6', categoryId: '4', amount: 3500, type: 'expense' },
    { _id: '7', categoryId: '4', amount: 1500, type: 'expense' },
    { _id: '8', categoryId: '5', amount: 50000, type: 'income' },
  ];

  // Use sample data if no props provided
  const finalCategories = categories.length > 0 ? categories : sampleCategories;
  const finalTransactions = transactions.length > 0 ? transactions : sampleTransactions;

  // Recalculate with final data
  const finalData = useMemo(() => {
    if (!finalCategories.length || !finalTransactions.length) {
      return { categoryData: [], totalSpent: 0, totalBudget: 0, hasData: false };
    }

    const data = finalCategories.map(category => {
      const categoryTransactions = finalTransactions.filter(t => t.categoryId === category._id);
      
      const spent = categoryTransactions
        .filter(t => t.type?.toLowerCase() === "expense")
        .reduce((sum, t) => sum + (t.amount || 0), 0);
      
      const income = categoryTransactions
        .filter(t => t.type?.toLowerCase() === "income")
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const budgetLimit = category.budget?.limit || 0;
      const budgetUtilization = budgetLimit > 0 ? (spent / budgetLimit) * 100 : 0;

      return {
        name: category.name,
        spent,
        income,
        budget: budgetLimit,
        utilization: budgetUtilization,
        type: category.type,
        icon: category.icon,
        color: category.color,
        period: category.budget?.period || 'Monthly',
        currency: category.budget?.currency || 'BDT',
        transactionCount: categoryTransactions.length,
        isOverBudget: spent > budgetLimit && budgetLimit > 0
      };
    }).filter(cat => cat.spent > 0 || cat.income > 0 || cat.budget > 0);

    const totalSpentAmount = data.reduce((sum, cat) => sum + cat.spent, 0);
    const totalBudgetAmount = data.reduce((sum, cat) => sum + cat.budget, 0);

    return {
      categoryData: data,
      totalSpent: totalSpentAmount,
      totalBudget: totalBudgetAmount,
      hasData: data.length > 0
    };
  }, [finalCategories, finalTransactions]);

  const finalPieChartData = finalData.categoryData
    .filter(cat => cat.spent > 0)
    .map(cat => ({
      name: cat.name,
      value: cat.spent,
      color: cat.color,
      icon: cat.icon
    }));

  const FinalCustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const categoryInfo = finalData.categoryData.find(c => c.name === label);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg">{categoryInfo?.icon}</span>
            <p className="font-semibold text-gray-800">{label}</p>
          </div>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey === 'spent' ? '💸' : entry.dataKey === 'income' ? '💰' : '🎯'} {entry.name}: {formatCurrency(entry.value, categoryInfo?.currency)}
            </p>
          ))}
          {categoryInfo && (
            <div className="border-t border-gray-200 mt-2 pt-2">
              <p className="text-xs text-gray-500">
                Budget Utilization: {categoryInfo.utilization.toFixed(1)}%
              </p>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const FinalPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = ((data.value / finalData.totalSpent) * 100).toFixed(1);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <span>{data.payload.icon}</span>
            <p className="font-medium text-gray-800">{data.name}</p>
          </div>
          <p className="text-sm text-gray-600">
            Amount: <span className="font-semibold">{formatCurrency(data.value)}</span>
          </p>
          <p className="text-sm text-gray-600">
            Share: <span className="font-semibold">{percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-xl border border-gray-100 p-8 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Category Analysis</h2>
          <p className="text-gray-600">Track spending patterns across categories</p>
        </div>
        <div className="flex space-x-4">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 text-white text-center">
            <p className="text-sm opacity-90">Total Spent</p>
            <p className="text-xl font-bold">{formatCurrency(finalData.totalSpent)}</p>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl p-4 text-white text-center">
            <p className="text-sm opacity-90">Total Budget</p>
            <p className="text-xl font-bold">{formatCurrency(finalData.totalBudget)}</p>
          </div>
        </div>
      </div>

      {finalData.hasData ? (
        <>
          {/* Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {finalData.categoryData.map((category, index) => (
              <div
                key={category.name}
                className="bg-white rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                      style={{ backgroundColor: `${category.color}20`, color: category.color }}
                    >
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 truncate">{category.name}</h3>
                      <p className="text-sm text-gray-500">{category.type}</p>
                    </div>
                  </div>
                  {category.isOverBudget && (
                    <div className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-medium">
                      Over Budget
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Spent:</span>
                    <span className="font-semibold text-red-600">
                      {formatCurrency(category.spent, category.currency)}
                    </span>
                  </div>
                  
                  {category.income > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Income:</span>
                      <span className="font-semibold text-green-600">
                        {formatCurrency(category.income, category.currency)}
                      </span>
                    </div>
                  )}

                  {category.budget > 0 && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Budget:</span>
                        <span className="font-semibold text-blue-600">
                          {formatCurrency(category.budget, category.currency)}
                        </span>
                      </div>
                      
                      {/* Budget Progress Bar */}
                      <div className="mt-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-gray-500">Budget Usage</span>
                          <span className="text-xs font-medium text-gray-700">
                            {category.utilization.toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-300 ${
                              category.isOverBudget 
                                ? 'bg-gradient-to-r from-red-500 to-red-600' 
                                : category.utilization > 80
                                ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                                : 'bg-gradient-to-r from-green-500 to-emerald-500'
                            }`}
                            style={{ 
                              width: `${Math.min(category.utilization, 100)}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center">
                    {category.transactionCount} transactions • {category.period}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Bar Chart */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">
                Category Spending Comparison
              </h3>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={finalData.categoryData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      tickFormatter={(value) => formatCurrency(value).replace('BDT', '৳')}
                    />
                    <Tooltip content={<FinalCustomTooltip />} />
                    <Legend />
                    <Bar 
                      dataKey="spent" 
                      name="Spent" 
                      fill="#FF6B6B"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar 
                      dataKey="budget" 
                      name="Budget" 
                      fill="#4ECDC4"
                      radius={[4, 4, 0, 0]}
                    />
                    {finalData.categoryData.some(cat => cat.income > 0) && (
                      <Bar 
                        dataKey="income" 
                        name="Income" 
                        fill="#45B7D1"
                        radius={[4, 4, 0, 0]}
                      />
                    )}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">
                Spending Distribution
              </h3>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={finalPieChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value, percent }) => 
                        `${name}: ${(percent * 100).toFixed(1)}%`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {finalPieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<FinalPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Summary Statistics */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Summary Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-800 mb-1">
                  {finalData.categoryData.length}
                </div>
                <div className="text-sm text-gray-600">Active Categories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">
                  {finalData.categoryData.filter(cat => cat.isOverBudget).length}
                </div>
                <div className="text-sm text-gray-600">Over Budget</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {finalData.totalBudget > 0 ? ((finalData.totalSpent / finalData.totalBudget) * 100).toFixed(1) : 0}%
                </div>
                <div className="text-sm text-gray-600">Overall Budget Usage</div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Data Available</h3>
          <p className="text-gray-600">
            {!finalCategories.length 
              ? "No categories found. Please add some categories to see your spending analysis."
              : "No transactions found. Start adding transactions to see your category breakdown."
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default CategoriWiseReport;