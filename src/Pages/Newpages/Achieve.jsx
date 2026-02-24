
import React from "react";

const achievements = [
  {
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    title: "Build live projects for your portfolio",
  },
  {
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    title: "Gain hands-on experience with corporate tools & workflows",
  },
  {
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    title: "Understand how real development teams operate",
  },
  {
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
    title: "Improve your technical & soft skills",
  },
];

const Achieve = () => {
  return (
<section className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className=" max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-6 xl:py-4 ">
      
        {/* Title */}
        <h2 className="text-3xl lg:text-5xl md:text-5xl xl:text[54px] xl:leading-[65px] font-medium text-gray-900 text-center">
          What You’ll Achieve
        </h2>


        {/* Subtitle */}
        <div className="mt-3 bg-orange-100 text-orange-600 px-5 py-1 rounded-full font-medium text-base text-center mx-auto flex items-center justify-center w-fit">
          By The End Of 12 Weeks, You’ll
        </div>


        {/* Cards */}
        <div className="mt-12 gap-4 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 lg:grid-cols-4">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl overflow-hidden transition-transform hover:-translate-y-2 duration-300"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-3">
                <p className="text-gray-800 text-sm md:text-base xl:text-[16px] xl:leading-[24px]">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achieve;
