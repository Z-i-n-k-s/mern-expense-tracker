import React, { useState, useEffect } from "react";
import WalletDetails from "./WalletDetails";

const WalletCardsCarousel = ({
  wallets,
  WALLETS_PER_VIEW,
  totalPages,
  currentIndex,
  carouselRef,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  nextSlide,
  prevSlide,
  goToSlide,
  setShowAddModal,
  setEditWallet,
  setDeleteWallet,
  getTextColor,
  getBadgeColor,
  formatBalance,
}) => {
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Auto-select default wallet when wallets change
  useEffect(() => {
    if (wallets && wallets.length > 0) {
      const defaultWallet =
        wallets.find((wallet) => wallet.isDefault) || wallets[0];
      setSelectedWallet(defaultWallet);
      setShowDetails(true);
    } else {
      setSelectedWallet(null);
      setShowDetails(false);
    }
  }, [wallets]);

  const handleWalletSelect = (wallet) => {
    if (selectedWallet?._id === wallet._id) {
      setSelectedWallet(null);
      setShowDetails(false);
    } else {
      setSelectedWallet(wallet);
      setShowDetails(true);
    }
  };

  return (
    <div className="p-4 md:p-8">
      {/* Centered Header Section */}
      <div className="text-center mb-12">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold text-gray-900">
            Wallet Collection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Organize and manage all your financial accounts in one beautiful
            place
          </p>
          {selectedWallet && (
            <div className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
              <span className="font-semibold">{selectedWallet.name}</span>
              <span className="mx-2">•</span>
              <span>Currently Active</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-8">
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white font-semibold rounded-2xl hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center mr-3">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <span className="text-lg">Create New Wallet</span>
          </button>
        </div>
      </div>

      {/* Enhanced Quick Stats */}
      {wallets.length > 0 && (
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-white via-gray-50 to-white rounded-3xl border border-gray-200 p-8 shadow-lg backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg
                    className="w-8 h-8"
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
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {wallets.length}
                </div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Total Wallets
                </div>
              </div>

              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {wallets.filter((w) => w.isDefault).length}
                </div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Default Wallet
                </div>
              </div>

              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {totalPages || Math.ceil(wallets.length / WALLETS_PER_VIEW)}
                </div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Collections
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wallet Cards Carousel */}
      {wallets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-14 h-14 text-gray-400"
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
          <div className="text-center max-w-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              No wallets yet
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Create your first wallet to start tracking your finances
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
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
        <div className="relative">
          {/* Carousel Container */}
          <div className="relative overflow-hidden">
            <div
              ref={carouselRef}
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              {/* Group wallets into pages */}
              {Array.from({ length: totalPages }, (_, pageIndex) => (
                <div
                  key={pageIndex}
                  className="w-full flex-shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2"
                >
                  {wallets
                    .slice(
                      pageIndex * WALLETS_PER_VIEW,
                      (pageIndex + 1) * WALLETS_PER_VIEW
                    )
                    .map((wallet) => {
                      const textColor = getTextColor(wallet.color);
                      const badgeColor = getBadgeColor(wallet.color);
                      const isSelected = selectedWallet?._id === wallet._id;

                      return (
                        <div
                          key={wallet._id}
                          onClick={() => handleWalletSelect(wallet)}
                          className={`group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 border overflow-hidden cursor-pointer ${
                            isSelected
                              ? "border-blue-500 ring-2 ring-blue-200 shadow-lg"
                              : "border-gray-100 hover:border-gray-200"
                          }`}
                        >
                          {/* Card Header with gradient background */}
                          <div
                            className={`relative px-6 py-8`}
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

                            {/* Selection indicator */}
                            {isSelected && (
                              <div className="absolute top-4 left-4">
                                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                  <div className="w-3 h-3 bg-white rounded-full"></div>
                                </div>
                              </div>
                            )}

                            {/* Default badge */}
                            {wallet.isDefault && (
                              <div className="absolute top-4 right-4">
                                <span
                                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badgeColor} backdrop-blur-sm`}
                                >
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
                              <h3
                                className={`text-xl font-bold truncate mb-3 ${textColor}`}
                              >
                                {wallet.name}
                              </h3>
                              <div className="flex items-baseline space-x-2">
                                <span
                                  className={`text-sm opacity-90 ${textColor}`}
                                >
                                  {wallet.currency}
                                </span>
                                <span
                                  className={`text-3xl font-bold ${textColor}`}
                                >
                                  {formatBalance(wallet.balance)}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Card Content */}
                          <div className="px-6 py-5">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                                {wallet.type}
                              </span>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEditWallet(wallet);
                                  }}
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
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDeleteWallet(wallet);
                                  }}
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

                          {/* Selection overlay */}
                          {isSelected && (
                            <div className="absolute inset-0 bg-blue-500/5 pointer-events-none"></div>
                          )}
                        </div>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          {totalPages > 1 && (
            <>
              {/* Previous Button */}
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow-lg transition-all duration-200 ${
                  currentIndex === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 hover:bg-gray-50 hover:shadow-xl"
                }`}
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
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                disabled={currentIndex === totalPages - 1}
                className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow-lg transition-all duration-200 ${
                  currentIndex === totalPages - 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 hover:bg-gray-50 hover:shadow-xl"
                }`}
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
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Pagination Dots */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-8">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    currentIndex === index
                      ? "bg-blue-600 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Wallet Counter */}
          {wallets.length > WALLETS_PER_VIEW && (
            <div className="text-center mt-4">
              <span className="text-sm text-gray-500">
                Showing {currentIndex * WALLETS_PER_VIEW + 1} -{" "}
                {Math.min(
                  (currentIndex + 1) * WALLETS_PER_VIEW,
                  wallets.length
                )}{" "}
                of {wallets.length} wallets
              </span>
            </div>
          )}
        </div>
      )}

      {/* Wallet Details */}
      {showDetails && selectedWallet && (
        <div className="mt-8 transform transition-all duration-300 ease-out">
          <WalletDetails
            selectedWallet={selectedWallet}
            setSelectedWallet={setSelectedWallet}
            setShowDetails={setShowDetails}
          />
        </div>
      )}

      {/* Help Text */}
      {wallets.length > 0 && (
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Click on any wallet card to view details and manage transactions
          </p>
        </div>
      )}
    </div>
  );
};

export default WalletCardsCarousel;
