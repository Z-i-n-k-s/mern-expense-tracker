import React, { useState } from "react";
import { useSelector } from "react-redux";
import SummaryApi from "../common";
import walletTypes from "../common/walletTypes";
import predefinedColors from "../common/colors";
import currencies from "../common/currencies";

const EditWallet = ({ wallet, onClose, onUpdate }) => {
  const user = useSelector((state) => state?.user?.user);
  const [walletData, setWalletData] = useState({ ...wallet });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setWalletData({
      ...walletData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleColorSelect = (color) => {
    setWalletData({ ...walletData, color });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!walletData.name.trim()) return;
    if (!user?._id) return;

    setLoading(true);

    try {
      const response = await fetch(SummaryApi.editWallet.url, {
        method: SummaryApi.editWallet.method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          walletId: walletData._id,
          name: walletData.name,
          balance: parseFloat(walletData.balance) || 0,
          type: walletData.type,
          currency: walletData.currency,
          isDefault: walletData.isDefault,
          color: walletData.color,
          userId: user._id,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onUpdate(data.wallet);
        onClose();
      } else {
        console.error("Error updating wallet:", data.message);
      }
    } catch (err) {
      console.error("Error updating wallet:", err);
    } finally {
      setLoading(false);
    }
  };

  const selectedType = walletTypes.find(
    (type) => type.value === walletData.type
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100 border border-white/20">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-tr from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative">
          {/* Header */}
          <div className="px-8 pt-8 pb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  Edit Wallet
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100/80 rounded-2xl transition-all duration-200 group backdrop-blur-sm"
              >
                <svg
                  className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Progress Indicator */}
            <div className="flex gap-2 mb-6">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                    i <= step
                      ? "bg-gradient-to-r from-yellow-500 to-orange-600"
                      : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="px-8 pb-8">
            {step === 1 ? (
              <div className="space-y-6">
                {/* Wallet Name */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800">
                    Wallet Name
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      name="name"
                      value={walletData.name}
                      onChange={handleChange}
                      placeholder="My Personal Wallet"
                      className="w-full px-4 py-4 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all outline-none bg-white/50 backdrop-blur-sm text-gray-800 placeholder-gray-500 group-hover:bg-white/70"
                      required
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-500/0 to-orange-500/0 group-focus-within:from-yellow-500/5 group-focus-within:to-orange-500/5 transition-all pointer-events-none"></div>
                  </div>
                </div>

                {/* Balance and Currency */}
                <div className="grid grid-cols-7 gap-3">
                  <div className="col-span-4 space-y-3">
                    <label className="block text-sm font-semibold text-gray-800">
                      Balance
                    </label>
                    <div className="relative group">
                      <input
                        type="number"
                        name="balance"
                        value={walletData.balance}
                        onChange={handleChange}
                        placeholder="0.00"
                        className="w-full px-4 py-4 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all outline-none bg-white/50 backdrop-blur-sm text-gray-800 placeholder-gray-500 group-hover:bg-white/70"
                        step="0.01"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/0 to-emerald-500/0 group-focus-within:from-green-500/5 group-focus-within:to-emerald-500/5 transition-all pointer-events-none"></div>
                    </div>
                  </div>
                  <div className="col-span-3 space-y-3">
                    <label className="block text-sm font-semibold text-gray-800">
                      Currency
                    </label>
                    <select
                      name="currency"
                      value={walletData.currency}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-200/80 rounded-2xl focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all outline-none bg-white/50 backdrop-blur-sm text-gray-800 appearance-none cursor-pointer hover:bg-white/70"
                    >
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>
                          {currency}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Wallet Type Selection */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-800">
                    Wallet Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {walletTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() =>
                          setWalletData({ ...walletData, type: type.value })
                        }
                        className={`p-4 rounded-2xl border-2 transition-all duration-200 group relative overflow-hidden ${
                          walletData.type === type.value
                            ? "border-yellow-500/50 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-lg shadow-yellow-500/10"
                            : "border-gray-200/80 bg-white/50 hover:bg-white/70 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex flex-col items-center gap-2 relative z-10">
                          <span className="text-2xl">{type.icon}</span>
                          <span className="text-sm font-medium text-gray-700">
                            {type.label}
                          </span>
                        </div>
                        {walletData.type === type.value && (
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${type.gradient} opacity-5 transition-opacity`}
                          ></div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!walletData.name.trim()}
                  className="w-full px-6 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-2xl hover:from-yellow-600 hover:to-orange-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none font-semibold shadow-lg disabled:cursor-not-allowed"
                >
                  Continue
                  <svg
                    className="w-4 h-4 ml-2 inline"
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
              </div>
            ) : (
              <div className="space-y-6">
                {/* Preview Card */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-800 mb-3">
                    Preview
                  </label>
                  <div
                    className="p-6 rounded-3xl text-white relative overflow-hidden shadow-xl"
                    style={{ backgroundColor: walletData.color }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                    <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full"></div>
                    <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full"></div>

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-2xl">{selectedType?.icon}</div>
                        <div className="text-right">
                          <div className="text-xs opacity-70">
                            {selectedType?.label}
                          </div>
                          <div className="text-sm font-medium">
                            {walletData.currency}
                          </div>
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="text-sm opacity-70">Balance</div>
                        <div className="text-2xl font-bold">
                          {walletData.currency} {walletData.balance || "0.00"}
                        </div>
                      </div>
                      <div className="text-lg font-semibold">
                        {walletData.name || "Wallet Name"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color Selection */}
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-gray-800">
                    Choose Color
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {predefinedColors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleColorSelect(color)}
                        className={`w-12 h-12 rounded-2xl transition-all transform hover:scale-110 focus:outline-none shadow-lg ${
                          walletData.color === color
                            ? "ring-4 ring-gray-300 scale-110"
                            : "hover:shadow-xl"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => setShowColorPicker(!showColorPicker)}
                      className="w-12 h-12 rounded-2xl border-2 border-dashed border-gray-300 hover:border-gray-400 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-all transform hover:scale-110 focus:outline-none bg-white/50"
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
                          strokeWidth={2}
                          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V1m0 18v2M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </button>
                  </div>
                  {showColorPicker && (
                    <div className="mt-3 relative w-full h-12">
                      <input
                        type="color"
                        value={walletData.color}
                        onChange={(e) => handleColorSelect(e.target.value)}
                        className="w-full h-full rounded-2xl cursor-pointer opacity-0 absolute inset-0"
                      />
                      <div className="w-full h-full rounded-2xl border-2 border-white/30 flex items-center justify-center text-white font-medium text-sm shadow-inner bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 via-purple-500 to-pink-500">
                        Choose Custom Color
                      </div>
                    </div>
                  )}
                </div>

                {/* Default Wallet Toggle */}
                <div className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-800">
                        Set as Default
                      </div>
                      <div className="text-xs text-gray-500">
                        Primary wallet for transactions
                      </div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={walletData.isDefault}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-yellow-300/50 rounded-full peer peer-checked:after:translate-x-7 peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all after:shadow-md peer-checked:bg-gradient-to-r peer-checked:from-yellow-500 peer-checked:to-orange-600"></div>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-4 border border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all font-semibold"
                    disabled={loading}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-2xl hover:from-yellow-600 hover:to-orange-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none font-semibold shadow-lg"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Updating...
                      </div>
                    ) : (
                      <>
                        Update Wallet
                        <svg
                          className="w-4 h-4 ml-2 inline"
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
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditWallet;