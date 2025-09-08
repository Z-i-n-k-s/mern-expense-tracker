import React, { useState, useRef, useEffect } from "react";
import { Wallet, TrendingUp, PiggyBank, Building2, ChevronLeft, ChevronRight, BarChart3, Target, AlertTriangle, CheckCircle, Calendar, DollarSign } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, Tooltip, Legend } from "recharts";

const WalletCategory = ({ categories = [], wallet = [] }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getSpendingStatus = (spent, budget) => {
    if (budget === 0) return { status: 'none', color: 'gray', percentage: 0 };
    const percentage = (spent / budget) * 100;
    
    if (percentage >= 100) return { status: 'over', color: 'red', percentage };
    if (percentage >= 80) return { status: 'high', color: 'orange', percentage };
    if (percentage >= 50) return { status: 'moderate', color: 'blue', percentage };
    return { status: 'good', color: 'green', percentage };
  };

  const categoryChartData = categories.map(cat => {
    const spent = cat.budget?.amountSpent || 0;
    const budget = cat.budget?.limit || 0;
    const status = getSpendingStatus(spent, budget);
    
    return {
      name: cat.name && cat.name.length > 8 ? cat.name.substring(0, 8) + '...' : (cat.name || 'Unnamed'),
      fullName: cat.name || 'Unnamed',
      budget: budget,
      spent: spent,
      remaining: Math.max(0, budget - spent),
      color: cat.color || '#10B981',
      status: status.status,
      statusColor: status.color,
      percentage: status.percentage
    };
  });

  const totalBudget = categoryChartData.reduce((sum, cat) => sum + cat.budget, 0);
  const totalSpent = categoryChartData.reduce((sum, cat) => sum + cat.spent, 0);
  const totalRemaining = totalBudget - totalSpent;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-800">{data.fullName}</p>
          <p className="text-blue-600">Budget: {formatCurrency(data.budget)}</p>
          <p className="text-green-600">Spent: {formatCurrency(data.spent)}</p>
          <p className="text-gray-600">Remaining: {formatCurrency(data.remaining)}</p>
          <p className="text-sm text-gray-500">{data.percentage.toFixed(1)}% used</p>
        </div>
      );
    }
    return null;
  };

  if (categories.length === 0) {
    return (
      <div className="p-6 space-y-8 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
        <div className="text-center py-20">
          <div className="relative mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <TrendingUp className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">+</span>
            </div>
          </div>
          <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
            Start Your Budget Journey
          </h3>
          <p className="text-gray-600 max-w-md mx-auto text-lg leading-relaxed">
            Create your first budget category to track spending and unlock powerful insights into your financial habits.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
              <BarChart3 className="w-4 h-4" />
              Visual Analytics
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
              <Target className="w-4 h-4" />
              Smart Budgeting
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
      {/* Header with Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalSpent)}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Remaining</p>
              <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totalRemaining)}
              </p>
            </div>
            <div className={`w-12 h-12 bg-gradient-to-br ${totalRemaining >= 0 ? 'from-emerald-500 to-emerald-600' : 'from-red-500 to-red-600'} rounded-xl flex items-center justify-center`}>
              <PiggyBank className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {categoryChartData.map((category, index) => {
          const status = getSpendingStatus(category.spent, category.budget);
          return (
            <div 
              key={index}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <h4 className="font-semibold text-gray-800">{category.fullName}</h4>
                </div>
                {status.status === 'over' && <AlertTriangle className="w-5 h-5 text-red-500" />}
                {status.status === 'good' && <CheckCircle className="w-5 h-5 text-green-500" />}
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Spent</span>
                  <span className="font-medium">{formatCurrency(category.spent)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget</span>
                  <span className="font-medium">{formatCurrency(category.budget)}</span>
                </div>
                
                {/* Progress Bar */}
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        status.status === 'over' ? 'bg-red-500' :
                        status.status === 'high' ? 'bg-orange-500' :
                        status.status === 'moderate' ? 'bg-blue-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(100, status.percentage)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>0%</span>
                    <span className={`font-medium ${
                      status.status === 'over' ? 'text-red-600' : 'text-gray-700'
                    }`}>
                      {status.percentage.toFixed(1)}%
                    </span>
                    <span>100%</span>
                  </div>
                </div>

                <div className={`text-right text-sm font-medium ${
                  category.remaining >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {category.remaining >= 0 ? 'Remaining: ' : 'Over by: '}
                  {formatCurrency(Math.abs(category.remaining))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Enhanced Budget vs Spent Chart */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              Budget Performance
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedPeriod('week')}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedPeriod === 'week' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Week
              </button>
              <button 
                onClick={() => setSelectedPeriod('month')}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedPeriod === 'month' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Month
              </button>
            </div>
          </div>
          
          {/* Enhanced Legend */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-100 border-2 border-blue-300"></div>
              <span className="text-xs text-gray-600 font-medium">Budget Limit</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500"></div>
              <span className="text-xs text-gray-600 font-medium">Good (&lt;50%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-500"></div>
              <span className="text-xs text-gray-600 font-medium">Moderate (50-80%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-500"></div>
              <span className="text-xs text-gray-600 font-medium">High (80-100%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-500"></div>
              <span className="text-xs text-gray-600 font-medium">Over Budget</span>
            </div>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                
                {/* Budget bars - enhanced styling */}
                <Bar 
                  dataKey="budget" 
                  fill="url(#budgetGradient)"
                  radius={[6, 6, 0, 0]} 
                  stroke="#93C5FD" 
                  strokeWidth={1}
                  name="Budget Limit"
                />
                
                {/* Spent bars - dynamic colors */}
                <Bar dataKey="spent" radius={[6, 6, 0, 0]} name="Amount Spent">
                  {categoryChartData.map((entry, index) => {
                    let fillColor;
                    
                    if (entry.percentage >= 100) {
                      fillColor = '#DC2626';
                    } else if (entry.percentage >= 80) {
                      fillColor = '#D97706';
                    } else if (entry.percentage >= 50) {
                      fillColor = '#2563EB';
                    } else {
                      fillColor = '#059669';
                    }
                    
                    return (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={fillColor}
                      />
                    );
                  })}
                </Bar>
                
                {/* Gradient Definitions */}
                <defs>
                  <linearGradient id="budgetGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#DBEAFE" />
                    <stop offset="100%" stopColor="#BFDBFE" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Enhanced Budget Distribution */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            Budget Allocation
          </h3>
          
          <div className="relative">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="budget"
                    onMouseEnter={(_, index) => setHoveredCategory(index)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    {categoryChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color}
                        stroke={hoveredCategory === index ? '#374151' : 'transparent'}
                        strokeWidth={hoveredCategory === index ? 2 : 0}
                        style={{
                          filter: hoveredCategory === index ? 'brightness(1.1)' : 'none',
                          transform: hoveredCategory === index ? 'scale(1.05)' : 'scale(1)',
                          transformOrigin: 'center',
                          transition: 'all 0.2s ease'
                        }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Center Total */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-xs text-gray-500 font-medium">Total Budget</p>
                <p className="text-lg font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
              </div>
            </div>
          </div>
          
          {/* Enhanced Legend */}
          <div className="mt-6 space-y-2 max-h-32 overflow-y-auto">
            {categoryChartData.map((entry, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
                  hoveredCategory === index ? 'bg-gray-50' : 'hover:bg-gray-50'
                }`}
                onMouseEnter={() => setHoveredCategory(index)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: entry.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">{entry.fullName}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">{formatCurrency(entry.budget)}</p>
                  <p className="text-xs text-gray-500">{((entry.budget / totalBudget) * 100).toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spending Status Overview */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          Spending Overview
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['good', 'moderate', 'high', 'over'].map(statusType => {
            const count = categoryChartData.filter(cat => cat.status === statusType).length;
            const colors = {
              good: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', icon: 'text-green-500' },
              moderate: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: 'text-blue-500' },
              high: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', icon: 'text-orange-500' },
              over: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: 'text-red-500' }
            };
            const labels = {
              good: 'On Track',
              moderate: 'Moderate Use',
              high: 'High Usage',
              over: 'Over Budget'
            };
            
            return (
              <div key={statusType} className={`${colors[statusType].bg} ${colors[statusType].border} border rounded-xl p-4`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${colors[statusType].text}`}>{labels[statusType]}</p>
                    <p className="text-2xl font-bold text-gray-900">{count}</p>
                  </div>
                  {statusType === 'good' && <CheckCircle className={`w-6 h-6 ${colors[statusType].icon}`} />}
                  {statusType === 'over' && <AlertTriangle className={`w-6 h-6 ${colors[statusType].icon}`} />}
                  {(statusType === 'moderate' || statusType === 'high') && <Target className={`w-6 h-6 ${colors[statusType].icon}`} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WalletCategory;