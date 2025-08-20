import React from "react";

const CarouselContainer = ({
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
  selectedWallet,
  handleWalletSelect,
  setEditWallet,
  setDeleteWallet,
  getTextColor,
  getBadgeColor,
  formatBalance,
}) => {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl bg-white/60 backdrop-blur-sm p-6 shadow-xl">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {Array.from({ length: totalPages }, (_, pageIndex) => (
            <div key={pageIndex} className="w-full flex-shrink-0">
              <div
                className="grid gap-10"
                style={{
                  gridTemplateColumns:
                    window.innerWidth >= 1024
                      ? `repeat(${Math.min(WALLETS_PER_VIEW || 3, 3)}, 1fr)`
                      : window.innerWidth >= 768
                      ? "repeat(2, 1fr)"
                      : "1fr",
                }}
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
                        className={`group relative cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? "scale-105 shadow-2xl"
                            : "hover:scale-105 hover:shadow-xl"
                        }`}
                        onClick={() => handleWalletSelect(wallet)}
                      >
                        {/* Card UI */}
                        <div
                          className={`bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                            isSelected
                              ? "border-blue-500 ring-4 ring-blue-500/20"
                              : "border-transparent shadow-lg"
                          }`}
                        >
                          {/* Header */}
                          <div
                            className="relative px-6 py-8 overflow-hidden"
                            style={{
                              background: `linear-gradient(135deg, ${
                                wallet.color || "#3B82F6"
                              } 0%, ${
                                wallet.color
                                  ? `${wallet.color}DD`
                                  : "#1E40AF"
                              } 100%)`,
                            }}
                          >
                            {/* ... header content ... */}
                            <h3
                              className={`text-xl font-bold truncate mb-3 ${textColor}`}
                            >
                              {wallet.name}
                            </h3>
                            <div className="flex items-baseline space-x-2">
                              <span
                                className={`text-sm opacity-90 ${textColor} font-medium`}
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

                          {/* Footer */}
                          <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-white">
                            <div className="flex justify-between items-center">
                              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 capitalize border">
                                💳 {wallet.type}
                              </span>
                              <div className="flex space-x-1">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEditWallet(wallet);
                                  }}
                                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                                >
                                  ✏️
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDeleteWallet(wallet);
                                  }}
                                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                  🗑️
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center mt-6 space-x-4">
          <button onClick={prevSlide} disabled={currentIndex === 0}>
            ◀
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button key={index} onClick={() => goToSlide(index)}>
              {currentIndex === index ? "●" : "○"}
            </button>
          ))}
          <button
            onClick={nextSlide}
            disabled={currentIndex === totalPages - 1}
          >
            ▶
          </button>
        </div>
      )}
    </div>
  );
};

export default CarouselContainer;
