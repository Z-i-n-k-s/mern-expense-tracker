import React, { useState } from 'react'
import { FaTimes, FaUser, FaEnvelope, FaShieldAlt, FaExclamationTriangle } from "react-icons/fa";
import { FaUserLarge } from "react-icons/fa6";
import SummaryApi from '../common';
import { toast } from 'react-toastify';

const DeleteUserDetails = ({
    name,
    email,
    role,
    userId, 
    onClose,
    profilePic,
    callFunc,
}) => {
    const [imgError, setImgError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const deleteUser = async() => {
        setIsLoading(true);
        try {
            console.log(userId);
            
            const dataResponse = await fetch(SummaryApi.deleteUser.url, {
                method: SummaryApi.deleteUser.method,
                credentials: 'include',
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({userId: userId})
            });
            
            const dataApi = await dataResponse.json();
            
            if (dataApi.success) {
                toast.success(dataApi.message);
                callFunc();
                onClose();
            }
            
            if (dataApi.error) {
                toast.error(dataApi.message);
                onClose();
            }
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
                {/* Header - Red gradient for warning */}
                <div className="relative bg-gradient-to-r from-red-600 to-red-700 px-6 py-8 text-center">
                    <button
                        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
                        onClick={onClose}
                    >
                        <FaTimes size={18} />
                    </button>
                    
                    <div className="flex items-center justify-center mb-2">
                        <FaExclamationTriangle className="w-6 h-6 text-white mr-2" />
                        <h2 className="text-2xl font-bold text-white">Delete User</h2>
                    </div>
                    <p className="text-red-100 text-sm">This action cannot be undone</p>
                </div>

                <div className="px-6 py-8">
                    {/* Warning Message */}
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                        <div className="flex items-center">
                            <FaExclamationTriangle className="w-5 h-5 text-red-600 mr-3 flex-shrink-0" />
                            <div>
                                <h3 className="text-sm font-medium text-red-800">Warning</h3>
                                <p className="text-sm text-red-700 mt-1">
                                    You are about to permanently delete this user. This action cannot be reversed.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Profile Picture Section */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="relative">
                            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                                {profilePic && !imgError ? (
                                    <img
                                        src={profilePic}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                        onError={() => setImgError(true)}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                                        <FaUserLarge className="w-10 h-10 text-white" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* User Details */}
                    <div className="space-y-6">
                        {/* Name Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <FaUser className="w-4 h-4 text-slate-400" />
                                Full Name
                            </label>
                            <div className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                                {name}
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <FaEnvelope className="w-4 h-4 text-slate-400" />
                                Email Address
                            </label>
                            <div className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                                {email}
                            </div>
                        </div>

                        {/* Role Field */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <FaShieldAlt className="w-4 h-4 text-slate-400" />
                                Account Role
                            </label>
                            <div className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 capitalize">
                                {role}
                            </div>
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
                            onClick={deleteUser}
                            disabled={isLoading}
                            className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-medium hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Deleting...
                                </div>
                            ) : (
                                "Delete User"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeleteUserDetails