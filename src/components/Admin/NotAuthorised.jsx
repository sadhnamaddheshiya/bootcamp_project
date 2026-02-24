import React from "react";

const NoAuth = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-50 overflow-hidden px-4">
      {/* Card */}
      <div
        className="relative w-full max-w-sm sm:max-w-md md:max-w-lg bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-6 sm:p-10 text-center animate-fadeIn
                      translate-x-8 md:translate-x-16"
      >
        {/* Icon */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <span className="text-red-600 text-3xl">⚠️</span>
        </div>

        {/* Heading */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-red-600 mb-2">
          Access Denied
        </h1>

        {/* Sub Text */}
        <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-6">
          You are not authorised to view this page.
        </p>

        {/* Button */}
        <button
          onClick={() => window.history.back()}
          className="px-4 sm:px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition-all animate-pulse text-sm sm:text-base"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NoAuth;
