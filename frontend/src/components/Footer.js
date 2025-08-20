import React from "react";
import Logo from "./Logo";
import {
  Wallet,
  PieChart,
  DollarSign,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const wallets = useSelector((state) => state.wallet.wallets);
  // Group balances by currency
  const balancesByCurrency = wallets.reduce((acc, w) => {
    if (!acc[w.currency]) acc[w.currency] = 0;
    acc[w.currency] += w.balance || 0;
    return acc;
  }, {});
  const user = useSelector((state) => state.user?.user);

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Logo & Branding */}
          <div className="flex flex-col items-center lg:items-start gap-3">
            <Logo w={140} h={45} />
            <p className="text-gray-600 text-sm text-center lg:text-left max-w-xs">
              Smart financial management made simple. Track, budget, and grow
              your wealth with confidence.
            </p>
            <div className="flex gap-2 mt-2 items-center">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-600 text-xs font-medium">
                Live Updates
              </span>
            </div>
          </div>

          {/* Financial Summary */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Wallet Balance */}

              <NavLink
                to="/wallets"
                className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-5 hover:shadow-lg hover:shadow-blue-100 transition-all duration-300 group block"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                      <Wallet size={20} className="text-blue-600" />
                    </div>
                    <span className="text-gray-700 text-sm font-medium">
                      Total Balance
                    </span>
                  </div>
                  <TrendingUp size={16} className="text-blue-500 opacity-60" />
                </div>

                {/* Show balances grouped by currency */}
                <div className="space-y-1">
                  {Object.entries(balancesByCurrency).map(
                    ([currency, balance]) => (
                      <p
                        key={currency}
                        className="text-lg font-semibold text-gray-900"
                      >
                        {currency} {balance.toFixed(2)}
                      </p>
                    )
                  )}
                </div>

                <p className="text-blue-600 text-xs">
                  Across {wallets.length} wallet
                  {wallets.length !== 1 ? "s" : ""}
                </p>
              </NavLink>

              {/* Analytics */}
              <NavLink
                to="/reports"
                className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-2xl p-5 hover:shadow-lg hover:shadow-purple-100 transition-all duration-300 group block"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                      <PieChart size={20} className="text-purple-600" />
                    </div>
                    <span className="text-gray-700 text-sm font-medium">
                      Analytics
                    </span>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-purple-500 opacity-60 group-hover:translate-x-1 transition-transform"
                  />
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  View Reports
                </p>
                <p className="text-purple-600 text-xs">Insights & trends</p>
              </NavLink>

              {/* Income vs Expense */}
              <NavLink
                to="/income-expence"
                className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-2xl p-5 hover:shadow-lg hover:shadow-emerald-100 transition-all duration-300 block"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <DollarSign size={20} className="text-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">
                    Income vs Expense
                  </span>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  Quick Overview
                </p>
                <p className="text-emerald-600 text-xs">
                  See your monthly flow
                </p>
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-gray-600 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()}{" "}
              <span className="font-medium">FinanceTracker</span>. All rights
              reserved.
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
              <NavLink
                to="/"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Home
              </NavLink>
              <NavLink
                to="/wallets"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Wallets
              </NavLink>
              <NavLink
                to="/reports"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Analytics
              </NavLink>
            </div>

            {/* Server Status */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span>Server Online</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
