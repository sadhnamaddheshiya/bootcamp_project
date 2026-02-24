import React, { useState, useEffect } from "react";
import API from "../../api";
import { toast } from "react-toastify";

const ChangePassword = ({ onClose }) => {
  let sessData;
  if(sessionStorage.length > 0) {
      sessData = JSON.parse(sessionStorage.userData);
  }

  const [formData, setFormData] = useState({
    password: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState({ text: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({
        text: "New Password and Confirm Password do not match!",
        type: "error",
      });
      return;
    }

    formData.id = sessData.id;
    //console.log('formData',formData);
    const userData = await API.post("/auth/update-password", formData);
    if(userData.data.status) {
      setMessage({
        text: userData.data.message,
        type: "success",
      });
    } else {
      setMessage({
        text: userData.data.message,
        type: "error",
      });
      return;
    }
    
    //setMessage({ text: "Password changed successfully!", type: "success" });

    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 px-4">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 relative animate-[fadeIn_0.3s_ease-in-out]">
        {/* ❌ Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-lg transition-colors"
        >
          ✖
        </button>

        {/* 🧭 Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Change Password
        </h2>

        {/* 🔔 Message */}
        {message.text && (
          <p
            className={`text-center text-sm mb-4 ${
              message.type === "success" ? "text-green-600" : "text-red-600"
            }`}
          >
            {message.text}
          </p>
        )}

        {/* 📝 Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* 🧩 Input Field Common Style */}
          <div className="relative group">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Current Password"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 
                         outline-none transition-all duration-200
                         focus:border-orange-500 focus:ring-2 focus:ring-orange-300 
                         placeholder-gray-400 group-hover:border-orange-400"
              required
            />
          </div>

          <div className="relative group">
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="New Password"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 
                         outline-none transition-all duration-200
                         focus:border-orange-500 focus:ring-2 focus:ring-orange-300 
                         placeholder-gray-400 group-hover:border-orange-400"
              required
            />
          </div>

          <div className="relative group">
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm New Password"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 
                         outline-none transition-all duration-200
                         focus:border-orange-500 focus:ring-2 focus:ring-orange-300 
                         placeholder-gray-400 group-hover:border-orange-400"
              required
            />
          </div>

          {/* 🧡 Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 
                       text-white font-semibold shadow-md hover:shadow-lg 
                       hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
