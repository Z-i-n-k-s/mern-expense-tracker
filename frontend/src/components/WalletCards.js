import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import AddNewWallet from "./AddNewWallet";
import DeleteWallet from "./DeleteWallet";
import EditWallet from "./EditWallet";
import SummaryApi from "../common";

const WalletCards = () => {
  const user = useSelector((state) => state?.user?.user);
  const [wallets, setWallets] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editWallet, setEditWallet] = useState(null);
  const [deleteWallet, setDeleteWallet] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to determine if a color is light or dark
  const isLightColor = (color) => {
    // Convert hex to RGB
    let r, g, b;
    
    if (color.startsWith('#')) {
      const hex = color.slice(1);
      if (hex.length === 3) {
        r = parseInt(hex[0] + hex[0], 16);
        g = parseInt(hex[1] + hex[1], 16);
        b = parseInt(hex[2] + hex[2], 16);
      } else {
        r = parseInt(hex.substr(0, 2), 16);
        g = parseInt(hex.substr(2, 2), 16);
        b = parseInt(hex.substr(4, 2), 16);
      }
    } else if (color.startsWith('rgb')) {
      const matches = color.match(/\d+/g);
      r = parseInt(matches[0]);
      g = parseInt(matches[1]);
      b = parseInt(matches[2]);
    } else {
      // For named colors, use a canvas to get RGB values
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = color;
      const computedColor = ctx.fillStyle;
      if (computedColor.startsWith('#')) {
        return isLightColor(computedColor);
      }
      // Default to dark if we can't determine
      return false;
    }

    // Calculate relative luminance using the formula from WCAG
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    // Return true if the color is light (luminance > 0.5)
    return luminance > 0.5;
  };

  // Function to get appropriate text color based on background
  const getTextColor = (backgroundColor) => {
    if (!backgroundColor) return 'text-black/80'; // Default
    
    const isLight = isLightColor(backgroundColor);
    return isLight ? 'text-black/80' : 'text-white/90';
  };

  // Function to get appropriate badge color based on background
  const getBadgeColor = (backgroundColor) => {
    if (!backgroundColor) return 'bg-black/20 text-black'; // Default
    
    const isLight = isLightColor(backgroundColor);
    return isLight 
      ? 'bg-black/20 text-black' 
      : 'bg-white/20 text-white';
  };
const fetchWallets = async () => {
      setLoading(true);
      if (!user?._id) return;
      try {
        const response = await fetch(SummaryApi.getWallets.url, {
          method: SummaryApi.getWallets.method,
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ userId: user._id }),
        });
        const data = await response.json();
        setWallets(data?.wallets || []);
      } catch (error) {
        console.error("Failed to fetch wallets:", error);
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    
    fetchWallets();
  }, [user]);

  const handleAddWallet = (walletData) => {
    setWallets((prev) => [...prev, walletData]);
    setShowAddModal(false);
  };

  const handleUpdateWallet = async () => {
  await fetchWallets();  // refresh wallets list from backend
  setEditWallet(null);   // close edit modal/form
};

const handleDeleteWallet = async (walletId) => {
  await fetchWallets();   // reload wallets list from backend
  setDeleteWallet(null);  // close delete modal/confirmation
};

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 font-medium">Loading your wallets...</p>
        </div>
      </div>
    );
  }

  const formatBalance = (balance) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(balance);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Wallets</h1>
          <p className="text-gray-600 mt-1">Manage your financial accounts</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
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
          Add Wallet
        </button>
      </div>

      {/* Wallet Cards Grid */}
      {wallets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 space-y-4">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No wallets yet
            </h3>
            <p className="text-gray-600 mb-4">
              Create your first wallet to start tracking your finances
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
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
              Create Wallet
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wallets.map((wallet) => {
            const textColor = getTextColor(wallet.color);
            const badgeColor = getBadgeColor(wallet.color);
            
            return (
              <div
                key={wallet._id}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 overflow-hidden"
              >
                {/* Card Header with gradient background */}
                <div
                  className={`relative p-6 pb-8`}
                  style={{
                    background: `linear-gradient(135deg, ${
                      wallet.color || "#3B82F6"
                    } 0%, ${
                      wallet.color ? `${wallet.color}CC` : "#1E40AF"
                    } 100%)`,
                  }}
                >
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>

                  {/* Default badge */}
                  {wallet.isDefault && (
                    <div className="absolute top-4 right-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColor} backdrop-blur-sm`}>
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
                    </div>
                  )}

                  <div className="relative z-10">
                    <h3 className={`text-lg font-bold truncate mb-2 ${textColor}`}>
                      {wallet.name}
                    </h3>
                    <div className="flex items-baseline space-x-1">
                      <span className={`text-sm opacity-90 ${textColor}`}>
                        {wallet.currency}
                      </span>
                      <span className={`text-2xl font-bold ${textColor}`}>
                        {formatBalance(wallet.balance)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                      {wallet.type}
                    </span>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => setEditWallet(wallet)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                        title="Edit wallet"
                      >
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
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => setDeleteWallet(wallet)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                        title="Delete wallet"
                      >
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showAddModal && (
        <AddNewWallet
          onAdd={handleAddWallet}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {editWallet && (
        <EditWallet
          wallet={editWallet}
          onClose={() => setEditWallet(null)}
          onUpdate={handleUpdateWallet}
        />
      )}

      {deleteWallet && (
        <DeleteWallet
          wallet={deleteWallet}
          onClose={() => setDeleteWallet(null)}
          onDelete={handleDeleteWallet}
        />
      )}
    </div>
  );
};

export default WalletCards;