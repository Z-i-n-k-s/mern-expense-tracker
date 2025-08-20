import React, { useState, useEffect, useRef } from "react";
import AddNewWallet from "./AddNewWallet";
import DeleteWallet from "./DeleteWallet";
import EditWallet from "./EditWallet";
import SummaryApi from "../common";
import { useDispatch, useSelector } from "react-redux";
import {
  setWallets,
  addWallet,
  updateWallet,
  deleteWallet,
} from "../store/walletSlice";
import WalletCardsCarousel from "./WalletCardsCarousel";

const WalletCards = () => {
  const user = useSelector((state) => state?.user?.user);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editWallet, setEditWallet] = useState(null);
  const [deleteWallet, setDeleteWallet] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const dispatch = useDispatch();
  const wallets = useSelector((state) => state.wallet.wallets);
  const carouselRef = useRef(null);

  const WALLETS_PER_VIEW = 3;
  const totalPages = Math.ceil(wallets.length / WALLETS_PER_VIEW);

  // Function to determine if a color is light or dark
  const isLightColor = (color) => {
    // Convert hex to RGB
    let r, g, b;

    if (color.startsWith("#")) {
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
    } else if (color.startsWith("rgb")) {
      const matches = color.match(/\d+/g);
      r = parseInt(matches[0]);
      g = parseInt(matches[1]);
      b = parseInt(matches[2]);
    } else {
      // For named colors, use a canvas to get RGB values
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = color;
      const computedColor = ctx.fillStyle;
      if (computedColor.startsWith("#")) {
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
    if (!backgroundColor) return "text-black/80"; // Default

    const isLight = isLightColor(backgroundColor);
    return isLight ? "text-black/80" : "text-white/90";
  };

  // Function to get appropriate badge color based on background
  const getBadgeColor = (backgroundColor) => {
    if (!backgroundColor) return "bg-black/20 text-black"; // Default

    const isLight = isLightColor(backgroundColor);
    return isLight ? "bg-black/20 text-black" : "bg-white/20 text-white";
  };

  // Carousel navigation functions
  const nextSlide = () => {
    if (currentIndex < totalPages - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Touch/swipe handlers
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const handleAddWallet = (walletData) => {
    dispatch(addWallet(walletData));
    setShowAddModal(false);
  };

  const handleUpdateWallet = (walletData) => {
    dispatch(updateWallet(walletData));
    setEditWallet(null);
  };

  const handleDeleteWallet = (walletId) => {
    dispatch(deleteWallet(walletId));
    setDeleteWallet(null);
    // Adjust current index if necessary
    const newWalletCount = wallets.length - 1;
    const newTotalPages = Math.ceil(newWalletCount / WALLETS_PER_VIEW);
    if (currentIndex >= newTotalPages && newTotalPages > 0) {
      setCurrentIndex(newTotalPages - 1);
    }
  };

  const formatBalance = (balance) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(balance);
  };



  return (
    <div className="p-4 md:p-8">
      {/* Wallet Cards Carousel */}
      <WalletCardsCarousel
        wallets={wallets}
        WALLETS_PER_VIEW={WALLETS_PER_VIEW}
        totalPages={totalPages}
        currentIndex={currentIndex}
        carouselRef={carouselRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
        goToSlide={goToSlide}
        setShowAddModal={setShowAddModal}
        setEditWallet={setEditWallet}
        setDeleteWallet={setDeleteWallet}
        getTextColor={getTextColor}
        getBadgeColor={getBadgeColor}
        formatBalance={formatBalance}
      />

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
