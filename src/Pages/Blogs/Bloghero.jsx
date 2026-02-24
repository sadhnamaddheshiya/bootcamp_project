import React from "react";

function BlogCard() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:px-0">
      {/* Blog Card */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          alt="Blog Cover"
          className="w-full h-64 sm:h-80 md:h-[400px] object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8 text-white">
          {/* Category Tag */}
          <span className="inline-block bg-blue-100 text-orange-500 font-semibold px-3 py-1 rounded-full text-xs sm:text-sm mb-3">
            Data Science
          </span>

          {/* Blog Title */}
          <h2 className="text-lg sm:text-2xl md:text-3xl font-bold leading-snug">
            Business Analytics Vs Data Science - Differences Explained
          </h2>

          {/* Meta Info */}
          <p className="text-gray-300 text-xs sm:text-sm mt-2">
            August 25, 2025 · 5 min read
          </p>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
