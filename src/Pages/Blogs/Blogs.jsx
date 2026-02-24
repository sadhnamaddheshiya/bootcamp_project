import React from "react";
import Bloghero from "./Bloghero";
import Card from "./Card";

function Blogs() {
  return (
    <>
    <div className=" bg-white md:px-0 mt-12 mb-12 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black">
          BuildUpBootCamp 
        </h1>

        {/* Right Paragraph */}
        <p className="text-gray-700 text-base sm:text-lg md:text-xl max-w-xl text-center md:text-right">
          The latest news, articles, student success stories.
        </p>
      </div>
    </div>
    <Bloghero/>
    <Card/>
    </>
  );
}

export default Blogs;
