import React, { useContext, useState, useRef, useEffect } from "react";
import { Search, Bell, Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { LiaSignOutAltSolid } from "react-icons/lia";
import { AuthContext } from "../../../context/AuthContext";

function Topbar({ onMenuClick }) {
  const location = useLocation();
  const pageTitle = (location.pathname.split("/").pop() || "dashboard").replace(
    /-/g,
    " "
  );
  const { logoutAdmin } = useContext(AuthContext);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const popupRef = useRef(null);

  // 🧾 Simulate notifications from API
  useEffect(() => {
    const sampleData = [
      { id: 1, text: "New student joined your course", read: false, time: "2m ago" },
      { id: 2, text: "Project deadline updated", read: true, time: "1h ago" },
      { id: 3, text: "Admin approved your request", read: false, time: "3h ago" },
      { id: 4, text: "New task assigned", read: true, time: "1d ago" },
      { id: 5, text: "Payment successful", read: false, time: "2d ago" },

      { id: 1, text: "New student joined your course", read: false, time: "2m ago" },
      { id: 2, text: "Project deadline updated", read: true, time: "1h ago" },
      { id: 3, text: "Admin approved your request", read: false, time: "3h ago" },
      { id: 4, text: "New task assigned", read: true, time: "1d ago" },
      { id: 5, text: "Payment successful", read: false, time: "2d ago" },
    ];
    setNotifications(sampleData);
  }, []);

  // 🧹 Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔢 Count unread
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="flex flex-col md:flex-row items-center justify-between bg-white px-4 sm:px-6 md:px-8 lg:px-10 py-3 border-b sticky top-0 z-50">
      {/* Left: Hamburger + Breadcrumb */}
      <div className="flex items-center flex-1 md:flex-auto w-full md:w-auto">
        <button
          className="md:hidden p-2 rounded hover:bg-gray-100 transition"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu className="w-6 h-6 text-gray-600" />
        </button>

        <div className="flex items-center gap-1 md:gap-2 text-sm sm:text-base md:text-lg truncate">
          <span className="font-semibold text-gray-600 truncate">
            BuildUp Bootcamp
          </span>
          <span className="text-gray-400 mx-1 truncate">{">"}</span>
          <span className="font-semibold capitalize text-gray-800 truncate">
            {pageTitle}
          </span>
        </div>
      </div>

      {/* Right + Search */}
      <div className="flex flex-1 md:flex-none items-center mt-2 md:mt-0 w-full md:w-auto flex-nowrap">
        <div className="flex-1 min-w-0 md:w-[250%] lg:w-[500px]">
          <div className="relative w-full">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-3 flex-shrink-0 relative">
          {/* 🔔 Bell */}
          <div
            className="relative p-2 cursor-pointer"
            onClick={() => setShowNotifications((p) => !p)}
          >
            <Bell className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500 hover:text-gray-700 transition-colors" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex items-center justify-center text-[10px] font-semibold text-white bg-orange-500 w-4 h-4 rounded-full border border-white">
                {unreadCount}
              </span>
            )}

            {/* Popup (no animation) */}
            {showNotifications && (
              <div
                ref={popupRef}
                className="absolute right-0 mt-2 w-72 bg-white shadow-xl rounded-xl border border-gray-200 z-50"
              >
                <div className="p-3 border-b text-gray-700 font-semibold flex justify-between">
                  Notifications
                  {unreadCount > 0 && (
                    <span className="text-xs text-orange-500">{unreadCount} new</span>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto">
                  {notifications.slice(0, 5).map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 hover:bg-gray-50 cursor-pointer text-sm border-b last:border-b-0 ${
                        n.read ? "text-gray-600" : "font-medium text-gray-800"
                      }`}
                      onClick={() =>
                        setNotifications((prev) =>
                          prev.map((x) =>
                            x.id === n.id ? { ...x, read: true } : x
                          )
                        )
                      }
                    >
                      {n.text}
                      <div className="text-xs text-gray-400 mt-1">{n.time}</div>
                    </div>
                  ))}
                </div>

                <div
                  onClick={() => {
                    setShowNotifications(false);
                    setShowAll(true);
                  }}
                  className="text-center text-sm py-2 border-t text-blue-600 cursor-pointer hover:underline"
                >
                  View all
                </div>
              </div>
            )}
          </div>

          {/* 🚪 Logout */}
          <div className="relative p-2 cursor-pointer">
            <LiaSignOutAltSolid
              className="w-5 sm:w-6 h-5 sm:h-6 text-gray-500 hover:text-gray-700 transition-colors"
              title="Sign Out"
              onClick={logoutAdmin}
            />
          </div>
        </div>
      </div>

      {/* 🔔 Full Notification Drawer (no animation) */}
      {showAll && (
        <div className="fixed top-0 right-0 w-full sm:w-[400px] h-full bg-white shadow-2xl z-[100] border-l">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-lg font-semibold">All Notifications</h2>
            <X
              className="w-6 h-6 text-gray-500 cursor-pointer hover:text-gray-700"
              onClick={() => setShowAll(false)}
            />
          </div>
          <div className="overflow-y-auto h-[calc(100%-60px)] p-4 space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-3 rounded-lg border ${
                  n.read ? "bg-gray-50" : "bg-orange-50"
                }`}
              >
                <div className="text-sm">{n.text}</div>
                <div className="text-xs text-gray-400 mt-1">{n.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Topbar;
