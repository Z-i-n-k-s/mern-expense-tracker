import React, { useState } from "react";
import ROLE from "../common/role";
import { FaTimes, FaUser, FaEnvelope, FaShieldAlt, FaEdit } from "react-icons/fa";
import SummaryApi from "../common";
import { toast } from "react-toastify";

const ChangeUserRole = ({ name, email, role, userId, onClose, callFunc }) => {
  const [userRole, setUserRole] = useState(role);
  const [userNewName, setUserNewName] = useState(name);
  const [userNewEmail, setUserNewEmail] = useState(email);
  const [isLoading, setIsLoading] = useState(false);

  const handleOnChangeSelect = (e) => {
    setUserRole(e.target.value);
    console.log(e.target.value);
  };

  const handleOnChangeName = (e) => {
    setUserNewName(e.target.value);
    console.log(e.target.value);
  };

  const handleOnChangeEmail = (e) => {
    setUserNewEmail(e.target.value);
    console.log(e.target.value);
  };

  const updateUserRole = async () => {
    setIsLoading(true);
    try {
      const fetchResponse = await fetch(SummaryApi.updateUser.url, {
        method: SummaryApi.updateUser.method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: userId,
          role: userRole,
          name: userNewName,
          email: userNewEmail,
        }),
      });

      const responseData = await fetchResponse.json();

      if (responseData.success) {
        toast.success(responseData.message);
        onClose();
        callFunc();
      } else {
        toast.error(responseData.message || "Failed to update user");
      }
      console.log("role updated", responseData);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-green-600 to-green-700 px-6 py-8 text-center">
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
            onClick={onClose}
          >
            <FaTimes size={18} />
          </button>
          
          <div className="flex items-center justify-center mb-2">
            <FaEdit className="w-6 h-6 text-white mr-2" />
            <h2 className="text-2xl font-bold text-white">Edit User Details</h2>
          </div>
          <p className="text-green-100 text-sm">Update user information and permissions</p>
        </div>

        <div className="px-6 py-8">
          {/* Current Values Display */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Current Information</h3>
            <div className="space-y-1 text-sm text-blue-700">
              <p><span className="font-medium">Name:</span> {name}</p>
              <p><span className="font-medium">Email:</span> {email}</p>
              <p><span className="font-medium">Role:</span> <span className="capitalize">{role}</span></p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaUser className="w-4 h-4 text-slate-400" />
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter new name"
                name="newName"
                value={userNewName}
                onChange={handleOnChangeName}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 outline-none"
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaEnvelope className="w-4 h-4 text-slate-400" />
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter new email"
                name="newEmail"
                value={userNewEmail}
                onChange={handleOnChangeEmail}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 outline-none"
              />
            </div>

            {/* Role Field */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaShieldAlt className="w-4 h-4 text-slate-400" />
                Account Role
              </label>
              <select
                value={userRole}
                onChange={handleOnChangeSelect}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 outline-none bg-white capitalize"
              >
                {Object.values(ROLE).map((el) => (
                  <option value={el} key={el} className="capitalize">
                    {el}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-slate-100">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={updateUserRole}
              disabled={isLoading}
              className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700 text-white font-medium hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Updating...
                </div>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeUserRole;