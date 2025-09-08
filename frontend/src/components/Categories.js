import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import AddNewCategory from "./AddNewCategory";
import RecentTransactions from "./RecentTransactions";
import SummaryApi from "../common";

const Categories = () => {
  const [showModal, setShowModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [transactionsLoading, setTransactionsLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const user = useSelector((state) => state?.user?.user);
  const scrollContainerRef = useRef(null);

  // Number of categories to show per slide
  const categoriesPerSlide = 4;
  const totalSlides = Math.ceil(categories.length / categoriesPerSlide);
  const fetchCategories = async () => {
    if (!user?._id) return;

    setLoading(true);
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
        // Auto-select first category if available
        if (data.data.length > 0) {
          setSelectedCategoryId(data.data[0]._id);
        }
      } else {
        setCategories([]);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [user?._id]);

  // Fetch transactions when selected category changes
  const fetchTransactions = async () => {
    if (!selectedCategoryId) return;

    setTransactionsLoading(true);
    try {
      const response = await fetch(SummaryApi.getTransactionsByCategory.url, {
        method: SummaryApi.getTransactionsByCategory.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          userId: user._id,
          categoryId: selectedCategoryId,
        }),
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
  useEffect(() => {
    fetchTransactions();
  }, [selectedCategoryId, user?._id]);

  const formatCurrency = (amount, currency = "USD") => {
    // Handle cases where currency might be undefined, null, or empty
    const safeCurrency = currency && currency.length === 3 ? currency : "USD";

    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: safeCurrency,
        minimumFractionDigits: 0,
      }).format(amount || 0);
    } catch (error) {
      // Fallback if currency code is still invalid
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
      }).format(amount || 0);
    }
  };

  const getProgressPercentage = (spent, limit) => {
    return Math.min((spent / limit) * 100, 100);
  };

  // Utility function for date formatting
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  // Function to get card colors based on category color
  const getBadgeColor = (categoryColor) => {
    if (!categoryColor)
      return {
        cardBackground: "#FFFFFF",
        badgeBackground: "#F3F4F6",
        badgeText: "#374151",
        borderColor: "#E5E7EB",
      };

    // Remove # if present and ensure we have a valid hex color
    const color = categoryColor.replace("#", "");

    // Validate hex color (should be 6 characters)
    if (color.length !== 6) {
      return {
        cardBackground: "#FFFFFF",
        badgeBackground: "#F3F4F6",
        badgeText: "#374151",
        borderColor: "#E5E7EB",
      };
    }

    try {
      const r = parseInt(color.substr(0, 2), 16);
      const g = parseInt(color.substr(2, 2), 16);
      const b = parseInt(color.substr(4, 2), 16);

      // Create very light background for card (5% opacity)
      const cardBackground = `rgba(${r}, ${g}, ${b}, 0.05)`;

      // Create medium background for badge (20% opacity)
      const badgeBackground = `rgba(${r}, ${g}, ${b}, 0.2)`;

      // Create border color (10% opacity)
      const borderColor = `rgba(${r}, ${g}, ${b}, 0.15)`;

      // Use original color for badge text, but make it darker if it's too light
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      let badgeText;

      if (brightness > 128) {
        // If original color is light, make it darker
        const darkR = Math.max(0, r - 80);
        const darkG = Math.max(0, g - 80);
        const darkB = Math.max(0, b - 80);
        badgeText = `rgb(${darkR}, ${darkG}, ${darkB})`;
      } else {
        // If original color is dark, use it as is
        badgeText = `rgb(${r}, ${g}, ${b})`;
      }

      return {
        cardBackground,
        badgeBackground,
        badgeText,
        borderColor,
      };
    } catch (error) {
      // Fallback to neutral colors if parsing fails
      return {
        cardBackground: "#FFFFFF",
        badgeBackground: "#F3F4F6",
        badgeText: "#374151",
        borderColor: "#E5E7EB",
      };
    }
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategoryId(categoryId);
  };

  const handelDeleteCategories = async (categoryIdToDelete) => {
    if (!user?._id || !categoryIdToDelete) return;

    setLoading(true);
    try {
      const response = await fetch(SummaryApi.deleteCategory.url, {
        method: SummaryApi.deleteCategory.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          userId: user._id,
          categoryId: categoryIdToDelete,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Remove the deleted category from the state
        setCategories((prev) =>
          prev.filter((cat) => cat._id !== categoryIdToDelete)
        );

        // If the deleted category was selected, select another one or clear selection
        if (selectedCategoryId === categoryIdToDelete) {
          const remainingCategories = categories.filter(
            (cat) => cat._id !== categoryIdToDelete
          );
          setSelectedCategoryId(
            remainingCategories.length > 0 ? remainingCategories[0]._id : null
          );
        }
      }
    } catch (err) {
      console.error("Error deleting categories:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (e, categoryId) => {
    e.stopPropagation(); // Prevent card selection when clicking delete
    if (window.confirm("Are you sure you want to delete this category?")) {
      handelDeleteCategories(categoryId);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (slideIndex) => {
    setCurrentSlide(slideIndex);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded-md w-48 mb-8"></div>
            <div className="grid gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
                      <div className="h-3 bg-gray-300 rounded w-48"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Categories
            </h1>
            <p className="text-gray-600">
              Manage your income and expense categories
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 ease-in-out"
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
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Add Category
          </button>
        </div>

        {/* Categories Slider */}
        {categories.length > 0 ? (
          <div className="mb-8">
            {/* Slider Container */}
            <div className="relative">
              {/* Navigation Buttons */}
              {totalSlides > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-gray-300"
                    disabled={currentSlide === 0}
                  >
                    <svg
                      className="w-5 h-5 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  <button
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-200 hover:border-gray-300"
                    disabled={currentSlide === totalSlides - 1}
                  >
                    <svg
                      className="w-5 h-5 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </>
              )}

              {/* Categories Grid */}
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-300 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {Array.from({ length: totalSlides }, (_, slideIndex) => (
                    <div key={slideIndex} className="w-full flex-shrink-0">
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {categories
                          .slice(
                            slideIndex * categoriesPerSlide,
                            (slideIndex + 1) * categoriesPerSlide
                          )
                          .map((category) => {
                            const progressPercentage = getProgressPercentage(
                              category.budget.amountSpent,
                              category.budget.limit
                            );
                            const isOverBudget =
                              category.budget.amountSpent >
                              category.budget.limit;
                            const isSelected =
                              selectedCategoryId === category._id;
                            const cardColors = getBadgeColor(category.color);

                            return (
                              <div
                                key={category._id}
                                onClick={() =>
                                  handleCategorySelect(category._id)
                                }
                                className={`rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border-2 cursor-pointer group ${
                                  isSelected
                                    ? "ring-2 ring-blue-200"
                                    : "hover:shadow-lg"
                                }`}
                                style={{
                                  backgroundColor: cardColors.cardBackground,
                                  borderColor: isSelected
                                    ? "#3B82F6"
                                    : cardColors.borderColor,
                                }}
                              >
                                {/* Header */}
                                <div className="flex items-start justify-between mb-4">
                                  <div className="flex items-center space-x-3">
                                    <div
                                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-sm"
                                      style={{
                                        backgroundColor: `${category.color}20`,
                                        color: category.color,
                                      }}
                                    >
                                      {category.icon}
                                    </div>
                                    <div>
                                      <h3
                                        className={`font-semibold text-lg group-hover:text-gray-800 ${
                                          isSelected
                                            ? "text-blue-900"
                                            : "text-gray-900"
                                        }`}
                                      >
                                        {category.name}
                                      </h3>
                                      <span
                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                        style={{
                                          backgroundColor:
                                            cardColors.badgeBackground,
                                          color: cardColors.badgeText,
                                        }}
                                      >
                                        {category.type}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    {isSelected && (
                                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                        <svg
                                          className="w-4 h-4 text-white"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                          />
                                        </svg>
                                      </div>
                                    )}
                                    <button
                                      onClick={(e) =>
                                        handleDeleteClick(e, category._id)
                                      }
                                      className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110"
                                      title="Delete category"
                                    >
                                      <svg
                                        className="w-4 h-4 text-red-600"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                        />
                                      </svg>
                                    </button>
                                  </div>
                                </div>

                                {/* Budget Info */}
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">
                                      Budget
                                    </span>
                                    <span className="font-semibold text-gray-900">
                                      {formatCurrency(
                                        category.budget.limit,
                                        category.budget.currency
                                      )}
                                    </span>
                                  </div>

                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">
                                      Spent
                                    </span>
                                    <span
                                      className={`font-semibold ${
                                        isOverBudget
                                          ? "text-red-600"
                                          : "text-gray-900"
                                      }`}
                                    >
                                      {formatCurrency(
                                        category.budget.amountSpent,
                                        category.budget.currency
                                      )}
                                    </span>
                                  </div>

                                  {/* Progress Bar */}
                                  <div className="space-y-2">
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div
                                        className={`h-2 rounded-full transition-all duration-500 ${
                                          isOverBudget
                                            ? "bg-red-500"
                                            : progressPercentage > 75
                                            ? "bg-yellow-500"
                                            : "bg-green-500"
                                        }`}
                                        style={{
                                          width: `${Math.min(
                                            progressPercentage,
                                            100
                                          )}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                      <span className="text-xs text-gray-500">
                                        {progressPercentage.toFixed(0)}% used
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        {category.budget.period}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Remaining Amount */}
                                  <div className="pt-2 border-t border-gray-100">
                                    <div className="flex justify-between items-center">
                                      <span className="text-sm text-gray-600">
                                        {isOverBudget
                                          ? "Over budget"
                                          : "Remaining"}
                                      </span>
                                      <span
                                        className={`font-semibold ${
                                          isOverBudget
                                            ? "text-red-600"
                                            : "text-green-600"
                                        }`}
                                      >
                                        {formatCurrency(
                                          Math.abs(
                                            category.budget.limit -
                                              category.budget.amountSpent
                                          ),
                                          category.budget.currency
                                        )}
                                      </span>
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

              {/* Slide Indicators */}
              {totalSlides > 1 && (
                <div className="flex justify-center mt-6 space-x-2">
                  {Array.from({ length: totalSlides }, (_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${
                        currentSlide === index
                          ? "bg-blue-500 w-8"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Recent Transactions Section */}
            {selectedCategoryId && (
              <div className="mt-8">
                <RecentTransactions
                  transactions={transactions}
                  loading={transactionsLoading}
                  formatDate={formatDate}
                  formatCurrency={formatCurrency}
                  onRefresh={fetchTransactions}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No categories yet
            </h3>
            <p className="text-gray-600 mb-6 max-w-sm mx-auto">
              Get started by creating your first category to organize your
              income and expenses.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 ease-in-out"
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
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Create Category
            </button>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <AddNewCategory
            onClose={() => {
              setShowModal(false); // close modal
              fetchCategories(); // refresh categories from server
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Categories;
