import React, { useState } from 'react'
import { FaTimes, FaUser, FaEnvelope, FaShieldAlt } from "react-icons/fa";
import { FaUserLarge } from "react-icons/fa6";

const DisplayUserDetails = ({
    name,
    email,
    role,
    onClose,
    profilePic,
}) => {
    const [imgError, setImgError] = useState(false);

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
                <div className="relative bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 text-center">
                    <button
                        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
                        onClick={onClose}
                    >
                        <FaTimes size={18} />
                    </button>
                    
                    <h2 className="text-2xl font-bold text-white mb-2">User Details</h2>
                    <p className="text-blue-100 text-sm">Account information overview</p>
                </div>

                <div className="px-6 py-8">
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
                                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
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

                    {/* Action Button */}
                    <div className="flex justify-center mt-8 pt-6 border-t border-slate-100">
                        <button
                            onClick={onClose}
                            className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DisplayUserDetails